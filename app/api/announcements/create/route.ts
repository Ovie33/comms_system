import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  sendAnnouncementEmails,
  getStudentEmailsForCourse,
  type AnnouncementEmailData,
} from "@/lib/email/emailService";

// POST /api/announcements/create - Create a new announcement
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      title,
      description,
      content,
      course,
      priority = "medium",
      status = "draft",
      attachments = [],
    } = body;

    // Validate required fields
    if (!title || !description || !content || !course) {
      return NextResponse.json(
        { error: "Title, description, content, and course are required" },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();

    // Get user info from headers (set by middleware)
    const userId = request.headers.get("x-user-id");
    const userRole = request.headers.get("x-user-role");
    // userEmail retrieved but not used in current flow

    if (!userId || userRole !== "admin") {
      return NextResponse.json(
        { error: "Admin access required" },
        { status: 403 }
      );
    }

    // Get user profile for author info
    const { createSupabaseAdminClient } = await import("@/lib/supabase/admin");
    const admin = createSupabaseAdminClient();
    const { data: profile } = await admin
      .from("users")
      .select("name")
      .eq("id", userId)
      .single();

    const authorName = profile?.name || "Admin";

    // Create announcement
    const announcementData = {
      title,
      description,
      full_content: content,
      course,
      priority,
      date: new Date().toISOString(),
      status,
      author_id: userId,
      author: authorName,
      attachments: attachments || [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const { data: announcement, error } = await supabase
      .from("announcements")
      .insert([announcementData])
      .select()
      .single();

    if (error) {
      console.error("Error creating announcement:", error);
      return NextResponse.json(
        { error: "Failed to create announcement" },
        { status: 500 }
      );
    }

    let emailResult = null;

    // If announcement is published, send emails to students
    if (status === "published") {
      try {
        // Get student emails for the course
        const studentEmails = await getStudentEmailsForCourse(course);

        if (studentEmails.length > 0) {
          // Prepare email data
          // const emailData: AnnouncementEmailData = {
          //   title,
          //   description,
          //   content,
          //   course,
          //   priority: priority as "high" | "medium" | "low",
          //   author: authorName,
          //   createdAt: announcement.created_at,
          //   attachments: attachments?.map((att: { name: string; url?: string }) => ({
          //     name: att.name,
          //     url: att.url || "#",
          //   })),
          // };

          // Send emails
          // emailResult = await sendAnnouncementEmails(emailData, studentEmails);
        } else {
          emailResult = {
            success: true,
            message: "No students enrolled in this course.",
          };
        }
      } catch (emailError) {
        console.error("Error sending emails:", emailError);
        emailResult = {
          success: false,
          message: "Failed to send email notifications.",
        };
      }

      // Log activity
      try {
        await supabase.from("activities").insert([
          {
            type: "announcement",
            action: "published",
            title: `Published announcement: ${title}`,
            user_id: userId,
            user_name: authorName,
            metadata: {
              announcement_id: announcement.id,
              course,
              priority,
              email_sent: emailResult?.success || false,
              recipients_count: emailResult?.success
                ? (
                  await getStudentEmailsForCourse(course)
                ).length
                : 0,
            },
            created_at: new Date().toISOString(),
          },
        ]);
      } catch (activityError) {
        console.error("Error logging activity:", activityError);
      }
    } else {
      // Log draft creation activity
      try {
        await supabase.from("activities").insert([
          {
            type: "announcement",
            action: "drafted",
            title: `Created draft: ${title}`,
            user_id: userId,
            user_name: authorName,
            metadata: {
              announcement_id: announcement.id,
              course,
              priority,
            },
            created_at: new Date().toISOString(),
          },
        ]);
      } catch (activityError) {
        console.error("Error logging activity:", activityError);
      }
    }

    // Prepare response
    const response: { success: boolean; announcement: unknown; message: string; email?: { success: boolean; message: string } } = {
      success: true,
      announcement,
      message:
        status === "published"
          ? "Announcement published successfully"
          : "Announcement saved as draft",
    };

    if (emailResult) {
      response.email = emailResult;
    }

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error("Error in POST /api/announcements/create:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// PUT /api/announcements/create - Update announcement status (draft to published)
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        { error: "Announcement ID and status are required" },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();

    // Get user info from headers (set by middleware)
    const userId = request.headers.get("x-user-id");
    const userRole = request.headers.get("x-user-role");

    if (!userId || userRole !== "admin") {
      return NextResponse.json(
        { error: "Admin access required" },
        { status: 403 }
      );
    }

    // Get existing announcement
    const { data: existingAnnouncement, error: fetchError } = await supabase
      .from("announcements")
      .select("*")
      .eq("id", id)
      .single();

    if (fetchError || !existingAnnouncement) {
      return NextResponse.json(
        { error: "Announcement not found" },
        { status: 404 }
      );
    }

    // Update announcement status
    const { data: announcement, error } = await supabase
      .from("announcements")
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("Error updating announcement:", error);
      return NextResponse.json(
        { error: "Failed to update announcement" },
        { status: 500 }
      );
    }

    let emailResult = null;

    // If changing from draft to published, send emails
    if (existingAnnouncement.status === "draft" && status === "published") {
      try {
        const studentEmails = await getStudentEmailsForCourse(
          existingAnnouncement.course
        );

        if (studentEmails.length > 0) {
          const emailData: AnnouncementEmailData = {
            title: existingAnnouncement.title,
            description: existingAnnouncement.description,
            content: existingAnnouncement.content,
            course: existingAnnouncement.course,
            priority: existingAnnouncement.priority,
            author: existingAnnouncement.author,
            createdAt: existingAnnouncement.created_at,
            attachments: existingAnnouncement.attachments?.map((att: { name: string; url?: string }) => ({
              name: att.name,
              url: att.url || "#",
            })),
          };

          emailResult = await sendAnnouncementEmails(emailData, studentEmails);
        }
      } catch (emailError) {
        console.error("Error sending emails:", emailError);
        emailResult = {
          success: false,
          message: "Failed to send email notifications.",
        };
      }
    }

    const response: { success: boolean; announcement: unknown; message: string; email?: { success: boolean; message: string } } = {
      success: true,
      announcement,
      message: `Announcement ${status} successfully`,
    };

    if (emailResult) {
      response.email = emailResult;
    }

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error in PUT /api/announcements/create:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
