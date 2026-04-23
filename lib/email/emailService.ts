import { createSupabaseServerClient } from "@/lib/supabase/server";
import nodemailer from "nodemailer";

export interface EmailTemplate {
  subject: string;
  htmlContent: string;
  textContent: string;
}

export interface AnnouncementEmailData {
  title: string;
  description: string;
  content: string;
  course: string;
  priority: "high" | "medium" | "low";
  author: string;
  createdAt: string;
  attachments?: { name: string; url: string }[];
}

// Email templates
export function createAnnouncementEmailTemplate(
  announcement: AnnouncementEmailData
): EmailTemplate {
  const priorityColor = {
    high: "#dc2626",
    medium: "#d97706",
    low: "#16a34a",
  };

  const priorityBg = {
    high: "#fef2f2",
    medium: "#fefbf2",
    low: "#f0fdf4",
  };

  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Announcement: ${announcement.title}</title>
        <style>
            body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f8fafc;
            }
            .container {
                background: white;
                border-radius: 8px;
                box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                overflow: hidden;
            }
            .header {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 30px 20px;
                text-align: center;
            }
            .header h1 {
                margin: 0;
                font-size: 24px;
                font-weight: 600;
            }
            .content {
                padding: 30px 20px;
            }
            .priority-badge {
                display: inline-block;
                padding: 4px 12px;
                border-radius: 20px;
                font-size: 12px;
                font-weight: 600;
                text-transform: uppercase;
                margin-bottom: 20px;
                color: ${priorityColor[announcement.priority]};
                background-color: ${priorityBg[announcement.priority]};
                border: 1px solid ${priorityColor[announcement.priority]}33;
            }
            .course-info {
                background: #f1f5f9;
                padding: 15px;
                border-radius: 6px;
                margin-bottom: 20px;
                border-left: 4px solid #3b82f6;
            }
            .course-info strong {
                color: #1e40af;
            }
            .announcement-content {
                background: #ffffff;
                border: 1px solid #e2e8f0;
                border-radius: 6px;
                padding: 20px;
                margin: 20px 0;
            }
            .announcement-content h3 {
                color: #1e293b;
                margin-top: 0;
            }
            .attachments {
                background: #f8fafc;
                border: 1px solid #e2e8f0;
                border-radius: 6px;
                padding: 15px;
                margin: 20px 0;
            }
            .attachment-item {
                display: flex;
                align-items: center;
                padding: 8px 0;
                border-bottom: 1px solid #e2e8f0;
            }
            .attachment-item:last-child {
                border-bottom: none;
            }
            .attachment-icon {
                width: 20px;
                height: 20px;
                margin-right: 10px;
                background: #3b82f6;
                border-radius: 3px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 10px;
                font-weight: bold;
            }
            .footer {
                background: #f1f5f9;
                padding: 20px;
                text-align: center;
                font-size: 14px;
                color: #64748b;
                border-top: 1px solid #e2e8f0;
            }
            .cta-button {
                display: inline-block;
                background: #3b82f6;
                color: white;
                padding: 12px 24px;
                text-decoration: none;
                border-radius: 6px;
                font-weight: 600;
                margin: 20px 0;
            }
            .meta-info {
                font-size: 14px;
                color: #64748b;
                margin-bottom: 20px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>📢 New Announcement</h1>
                <p style="margin: 10px 0 0 0; opacity: 0.9;">University Communications System</p>
            </div>
            
            <div class="content">
                <div class="priority-badge">${
                  announcement.priority
                } Priority</div>
                
                <h2 style="color: #1e293b; margin: 0 0 15px 0;">${
                  announcement.title
                }</h2>
                
                <div class="meta-info">
                    <strong>Posted by:</strong> ${announcement.author}<br>
                    <strong>Date:</strong> ${new Date(
                      announcement.createdAt
                    ).toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                </div>
                
                <div class="course-info">
                    <strong>Course:</strong> ${announcement.course}
                </div>
                
                <div class="announcement-content">
                    <h3>Description</h3>
                    <p>${announcement.description}</p>
                    
                    <h3>Full Details</h3>
                    <div>${announcement.content}</div>
                </div>
                
                ${
                  announcement.attachments &&
                  announcement.attachments.length > 0
                    ? `
                <div class="attachments">
                    <h4 style="margin: 0 0 15px 0; color: #1e293b;">📎 Attachments</h4>
                    ${announcement.attachments
                      .map(
                        (attachment) => `
                        <div class="attachment-item">
                            <div class="attachment-icon">📄</div>
                            <a href="${attachment.url}" style="color: #3b82f6; text-decoration: none;">${attachment.name}</a>
                        </div>
                    `
                      )
                      .join("")}
                </div>
                `
                    : ""
                }
                
                <div style="text-align: center;">
                    <a href="${
                      process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
                    }/student/announcements" class="cta-button">
                        View in Portal
                    </a>
                </div>
            </div>
            
            <div class="footer">
                <p>This is an automated message from the University Communications System.</p>
                <p>Please do not reply to this email. For questions, contact your course instructor or administration.</p>
            </div>
        </div>
    </body>
    </html>
  `;

  const textContent = `
NEW ANNOUNCEMENT: ${announcement.title}

Priority: ${announcement.priority.toUpperCase()}
Course: ${announcement.course}
Posted by: ${announcement.author}
Date: ${new Date(announcement.createdAt).toLocaleDateString()}

Description:
${announcement.description}

Full Content:
${announcement.content.replace(/<[^>]*>/g, "")} // Strip HTML tags

${
  announcement.attachments && announcement.attachments.length > 0
    ? `
Attachments:
${announcement.attachments.map((att) => `- ${att.name}: ${att.url}`).join("\n")}
`
    : ""
}

View this announcement in your student portal: ${
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  }/student/announcements

---
This is an automated message from the University Communications System.
Please do not reply to this email.
  `;

  return {
    subject: `[${announcement.course}] ${announcement.title}`,
    htmlContent,
    textContent,
  };
}

// Get all student emails for a course
export async function getStudentEmailsForCourse(
  courseCode: string
): Promise<string[]> {
  try {
    const supabase = await createSupabaseServerClient();

    if (courseCode === "General") {
      // For general announcements, get all student emails
      const { data: students, error } = await supabase
        .from("profiles")
        .select("email")
        .eq("role", "student");

      if (error) {
        console.error("Error fetching all student emails:", error);
        return [];
      }

      return (
        students?.map((student: { email: string }) => student.email).filter(Boolean) || []
      );
    } else {
      // For course-specific announcements, get enrolled students
      const { data: enrollments, error } = await supabase
        .from("course_enrollments")
        .select(
          `
          profiles!inner (
            email
          )
        `
        )
        .eq("course_code", courseCode);

      if (error) {
        console.error("Error fetching course student emails:", error);
        return [];
      }

      return (
        enrollments
          ?.flatMap((enrollment: { profiles: { email: string }[] }) => enrollment.profiles.map(p => p.email))
          .filter(Boolean) || []
      );
    }
  } catch (error) {
    console.error("Error in getStudentEmailsForCourse:", error);
    return [];
  }
}

// Send email using Supabase Edge Functions or external service
export async function sendAnnouncementEmails(
  announcement: AnnouncementEmailData,
  recipientEmails: string[]
): Promise<{ success: boolean; message: string; failedEmails?: string[] }> {
  const emailTemplate = createAnnouncementEmailTemplate(announcement);

  if (process.env.NODE_ENV === "development") {
    // Use Ethereal for fast local development
    try {
      const transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false, // true for 465, false for other ports
        auth: {
          user: process.env.ETHEREAL_USER, // Generate credentials at https://ethereal.email/create
          pass: process.env.ETHEREAL_PASS,
        },
      });

      const info = await transporter.sendMail({
        from: '"UniComms System" <noreply@unicomms.system>',
        to: recipientEmails.join(", "),
        subject: emailTemplate.subject,
        text: emailTemplate.textContent,
        html: emailTemplate.htmlContent,
      });

      console.log("Message sent: %s", info.messageId);
      const previewUrl = nodemailer.getTestMessageUrl(info);
      console.log("Preview URL: %s", previewUrl);

      return {
        success: true,
        message: `DEV: Email preview link sent to console. Preview at: ${previewUrl}`,
      };
    } catch (error) {
      console.error("Error sending email with Ethereal:", error);
      return {
        success: false,
        message: "Failed to send development email.",
        failedEmails: recipientEmails,
      };
    }
  } else {
    // Production: Use Supabase Edge Functions
    try {
      const supabase = await createSupabaseServerClient();
      const { error } = await supabase.functions.invoke(
        "send-announcement-email",
        {
          body: {
            recipients: recipientEmails,
            subject: emailTemplate.subject,
            htmlContent: emailTemplate.htmlContent,
            textContent: emailTemplate.textContent,
            announcement: {
              id: Date.now(), // temporary ID
              title: announcement.title,
              course: announcement.course,
              priority: announcement.priority,
            },
          },
        }
      );

      if (error) {
        console.error("Error sending emails via Edge Function:", error);
        return {
          success: false,
          message:
            "Email service temporarily unavailable. Announcement saved successfully.",
        };
      }

      return {
        success: true,
        message: `Announcement published and emails sent to ${recipientEmails.length} students.`,
      };
    } catch (error) {
      console.error("Error in sendAnnouncementEmails (production):", error);
      return {
        success: false,
        message: "Failed to send emails. Announcement saved successfully.",
        failedEmails: recipientEmails,
      };
    }
  }
}

// Alternative email service integration (example with SendGrid)
export async function sendEmailsWithSendGrid(
  announcement: AnnouncementEmailData,
  recipientEmails: string[]
): Promise<{ success: boolean; message: string }> {
  // This is an example implementation for SendGrid
  // You would need to install @sendgrid/mail and configure it

  /*
  const sgMail = require('@sendgrid/mail');
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  
  const emailTemplate = createAnnouncementEmailTemplate(announcement);
  
  const msg = {
    to: recipientEmails,
    from: process.env.FROM_EMAIL,
    subject: emailTemplate.subject,
    text: emailTemplate.textContent,
    html: emailTemplate.htmlContent,
  };
  
  try {
    await sgMail.sendMultiple(msg);
    return {
      success: true,
      message: `Emails sent successfully to ${recipientEmails.length} recipients.`
    };
  } catch (error) {
    console.error('SendGrid error:', error);
    return {
      success: false,
      message: 'Failed to send emails via SendGrid.'
    };
  }
  */

  // Placeholder implementation
  console.log(
    "SendGrid integration not configured. Would send to:",
    recipientEmails.length,
    "recipients"
  );
  return {
    success: true,
    message: `Mock: Emails sent to ${recipientEmails.length} students via SendGrid.`,
  };
}
