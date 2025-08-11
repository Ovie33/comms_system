"use client";

import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { notFound, useParams } from "next/navigation";
import { useAnnouncementById, useStudentData } from "@/hooks/useData";
import { Announcement, Attachment } from "@/lib/types";

const priorityColors: { [key: string]: string } = {
  high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  medium:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};

export default function AnnouncementDetailPage() {
  const params = useParams();
  const announcementId = parseInt(params.id as string);

  const { studentData, loading: studentLoading } = useStudentData("ST2024001");
  const {
    announcement,
    loading: announcementLoading,
  }: { announcement: Announcement | null; loading: boolean } =
    useAnnouncementById(announcementId);

  if (studentLoading || announcementLoading) {
    return (
      <Layout
        userName="Loading..."
        userId="..."
        role="student"
        showWelcome={false}
      >
        <div className="p-4 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-theme-secondary">Loading...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (!announcement) {
    notFound();
  }

  if (!studentData) {
    return (
      <Layout
        userName="Student"
        userId="ST2024001"
        role="student"
        showWelcome={false}
      >
        <div className="p-4 text-center">
          <p className="text-red-600 dark:text-red-400">
            Error loading student data
          </p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout
      userName={studentData.name}
      userId={studentData.studentId}
      role="student"
      showWelcome={false}
    >
      <div className="p-2 sm:p-3">
        {/* Back Buttons */}
        <div className="mb-3 flex flex-col sm:flex-row gap-2">
          <Button href="/student/announcements" variant="outline">
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Announcements
          </Button>
          <Button href="/student" variant="outline">
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            Back to Dashboard
          </Button>
        </div>

        {/* Main Content */}
        <div className=" mx-auto">
          <Card>
            <CardContent>
              {/* Announcement Header */}
              <div className="mb-3">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-1">
                      <h1 className="text-2xl md:text-3xl font-bold text-theme-primary">
                        {announcement.title}
                      </h1>
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                          priorityColors[announcement.priority]
                        }`}
                      >
                        {announcement.priority.charAt(0).toUpperCase() +
                          announcement.priority.slice(1)}{" "}
                        Priority
                      </span>
                    </div>

                    <div className="flex flex-col space-y-2 sm:flex-row sm:flex-wrap sm:items-center sm:space-y-0 sm:gap-4 text-sm text-theme-secondary">
                      <span className="flex items-center">
                        <svg
                          className="w-4 h-4 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        {new Date(announcement.date).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          }
                        )}
                      </span>
                      <span className="flex items-center">
                        <svg
                          className="w-4 h-4 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                        {announcement.author}
                      </span>
                      <span className="flex items-center">
                        <svg
                          className="w-4 h-4 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                          />
                        </svg>
                        {announcement.course}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Announcement Content */}
              <div className="prose prose-gray dark:prose-invert max-w-none mb-4">
                <div
                  dangerouslySetInnerHTML={{ __html: announcement.fullContent }}
                />
              </div>

              {/* Attachments */}
              {announcement.attachments &&
                announcement.attachments.length > 0 && (
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-theme-primary mb-2">
                      Attachments
                    </h3>
                    <div className="space-y-2">
                      {announcement.attachments.map(
                        (attachment: Attachment, index: number) => (
                          <div
                            key={index}
                            className="flex items-center p-3 bg-theme-secondary rounded-lg"
                          >
                            <svg
                              className="w-5 h-5 text-theme-tertiary mr-3"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                              />
                            </svg>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-theme-primary">
                                {attachment.name}
                              </p>
                              <p className="text-xs text-theme-tertiary">
                                {attachment.size}
                              </p>
                            </div>
                            <Button variant="outline" size="sm">
                              Download
                            </Button>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
