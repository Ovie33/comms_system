import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  sendAnnouncementEmails,
  getStudentEmailsForCourse,
  type AnnouncementEmailData,
} from "@/lib/email/emailService";

// GET /api/announcements/[id] - Get a specific announcement
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json(
        { error: "Announcement ID is required" },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();

    // Get user info from headers (set by middleware)
    const userId = request.headers.get("x-user-id");
    const userRole = request.headers.get("x-user-role");

    if (!userId || !userRole) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    // Fetch announcement with author info
    const { data: announcement, error } = await supabase
      .from("announcements")
      .select(
        `
        *,
        users!announcements_author_id_fkey (
          name,
          email
        )
      `
      )
      .eq("id", id)
      .single();

    if (error || !announcement) {
      return NextResponse.json(
        { error: "Announcement not found" },
        { status: 404 }
      );
    }

    // For students, check if they have access to this announcement
    if (userRole === "student") {
      // Check if announcement is published
      if (announcement.status !== "published") {
        return NextResponse.json(
          { error: "Announcement not found" },
          { status: 404 }
        );
      }

      // Check if student is enrolled in the course (unless it's a general announcement)
      if (announcement.course !== "General") {
        const { data: enrollment } = await supabase
          .from("course_enrollments")
          .select("id")
          .eq("student_id", userId)
          .eq("course_code", announcement.course)
          .single();

        if (!enrollment) {
          return NextResponse.json({ error: "Access denied" }, { status: 403 });
        }
      }
    }

    return NextResponse.json({ announcement });
  } catch (error) {
    console.error("Error in GET /api/announcements/[id]:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// PUT /api/announcements/[id] - Update an announcement
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const body = await request.json();

    if (!id) {
      return NextResponse.json(
        { error: "Announcement ID is required" },
        { status: 400 }
      );
    }

    const {
      title,
      description,
      content,
      course,
      priority,
      status,
      attachments,
    } = body;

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

    // Prepare update data
    const updateData: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };

    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (content !== undefined) updateData.content = content;
    if (course !== undefined) updateData.course = course;
    if (priority !== undefined) updateData.priority = priority;
    if (status !== undefined) updateData.status = status;
    if (attachments !== undefined) updateData.attachments = attachments;

    // Update announcement
    const { data: announcement, error } = await supabase
      .from("announcements")
      .update(updateData)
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

    // If status changed from draft to published, send emails
    if (existingAnnouncement.status === "draft" && status === "published") {
      try {
        const studentEmails = await getStudentEmailsForCourse(
          announcement.course
        );

        if (studentEmails.length > 0) {
          const emailData: AnnouncementEmailData = {
            title: announcement.title,
            description: announcement.description,
            content: announcement.content,
            course: announcement.course,
            priority: announcement.priority,
            author: announcement.author,
            createdAt: announcement.created_at,
            attachments: announcement.attachments?.map((att: { name: string; url?: string }) => ({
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

      // Log activity
      try {
        await supabase.from("activities").insert([
          {
            type: "announcement",
            action: "published",
            title: `Published announcement: ${announcement.title}`,
            user_id: userId,
            user_name: announcement.author,
            metadata: {
              announcement_id: announcement.id,
              course: announcement.course,
              priority: announcement.priority,
              email_sent: emailResult?.success || false,
            },
            created_at: new Date().toISOString(),
          },
        ]);
      } catch (activityError) {
        console.error("Error logging activity:", activityError);
      }
    } else {
      // Log update activity
      try {
        await supabase.from("activities").insert([
          {
            type: "announcement",
            action: "updated",
            title: `Updated announcement: ${announcement.title}`,
            user_id: userId,
            user_name: announcement.author,
            metadata: {
              announcement_id: announcement.id,
              course: announcement.course,
              priority: announcement.priority,
            },
            created_at: new Date().toISOString(),
          },
        ]);
      } catch (activityError) {
        console.error("Error logging activity:", activityError);
      }
    }

    const response: { success: boolean; announcement: unknown; message: string; email?: { success: boolean; message: string } } = {
      success: true,
      announcement,
      message: "Announcement updated successfully",
    };

    if (emailResult) {
      response.email = emailResult;
    }

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error in PUT /api/announcements/[id]:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// DELETE /api/announcements/[id] - Delete an announcement
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json(
        { error: "Announcement ID is required" },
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

    // Get existing announcement for logging
    const { data: existingAnnouncement } = await supabase
      .from("announcements")
      .select("title, course, author")
      .eq("id", id)
      .single();

    // Delete announcement
    const { error } = await supabase
      .from("announcements")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Error deleting announcement:", error);
      return NextResponse.json(
        { error: "Failed to delete announcement" },
        { status: 500 }
      );
    }

    // Log activity
    if (existingAnnouncement) {
      try {
        await supabase.from("activities").insert([
          {
            type: "announcement",
            action: "deleted",
            title: `Deleted announcement: ${existingAnnouncement.title}`,
            user_id: userId,
            user_name: existingAnnouncement.author,
            metadata: {
              announcement_id: id,
              course: existingAnnouncement.course,
            },
            created_at: new Date().toISOString(),
          },
        ]);
      } catch (activityError) {
        console.error("Error logging activity:", activityError);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Announcement deleted successfully",
    });
  } catch (error) {
    console.error("Error in DELETE /api/announcements/[id]:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
