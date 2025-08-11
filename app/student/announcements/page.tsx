"use client";

import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/Button";
import { AnnouncementCard } from "@/components/student/AnnouncementCard";
import { useAnnouncements, useStudentData } from "@/hooks/useData";

export default function AnnouncementsPage() {
  const { studentData, loading: studentLoading } = useStudentData("ST2024001");
  const { announcements, loading: announcementsLoading } = useAnnouncements();

  if (studentLoading || announcementsLoading || !studentData) {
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
            <p className="text-theme-secondary">Loading announcements...</p>
          </div>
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
      <div className="p-3">
        {/* Back Button */}
        <div className="mb-4">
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
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Dashboard
          </Button>
        </div>

        {/* Page Header */}
        <div className="mb-4">
          <h1 className="text-3xl font-bold text-theme-primary mb-2">
            All Announcements
          </h1>
          <p className="text-theme-secondary">
            Stay updated with the latest news and information from your courses
            and university.
          </p>
        </div>

        {/* Announcements List */}
        <div className="space-y-3">
          {announcements.map((announcement) => (
            <AnnouncementCard
              key={announcement.id}
              announcement={{
                ...announcement,
                status: announcement.status || "published",
              }}
              variant="full"
            />
          ))}
        </div>
      </div>
    </Layout>
  );
}
