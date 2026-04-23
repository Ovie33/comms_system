"use client";

import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

// Student data (in a real app, this would come from authentication/context)
const studentData = {
  name: "Alex Johnson",
  studentId: "ST2024001",
};

export default function NotFound() {
  return (
    <Layout
      userName={studentData.name}
      userId={studentData.studentId}
      role="student"
      showWelcome={false}
    >
      <div className="p-6">
        {/* Back Button */}
        <div className="mb-6">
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
        </div>

        {/* Not Found Content */}
        <div className="max-w-2xl mx-auto text-center">
          <Card>
            <CardContent className="py-16">
              <div className="mb-8">
                <svg
                  className="w-24 h-24 mx-auto text-gray-400 dark:text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Announcement Not Found
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                The announcement you&apos;re looking for doesn&apos;t exist or may have
                been removed.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button href="/student/announcements">
                  View All Announcements
                </Button>
                <Button href="/student" variant="outline">
                  Back to Dashboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
