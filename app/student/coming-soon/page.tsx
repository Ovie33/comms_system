"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useStudentData } from "@/hooks/useData";

export default function ComingSoonPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const feature = searchParams.get("feature") || "Feature";
  const { studentData, loading } = useStudentData("ST2024001");

  const handleBackToDashboard = () => {
    router.push("/student");
  };

  if (loading || !studentData) {
    return (
      <Layout
        userName="Loading..."
        userId="..."
        role="student"
        showWelcome={false}
      >
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-theme-secondary">Loading...</p>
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
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl mx-auto text-center">
          <CardContent className="py-16 px-8">
            {/* Coming Soon Icon */}
            <div className="mb-8">
              <div className="w-24 h-24 mx-auto bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center animate-pulse">
                <svg
                  className="w-12 h-12 text-blue-600 dark:text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>

            {/* Main Content */}
            <h1 className="text-4xl font-bold text-theme-primary mb-4">
              {feature} Coming Soon!
            </h1>

            <p className="text-xl text-theme-secondary mb-8 leading-relaxed">
              We&apos;re working hard to bring you the{" "}
              <strong>{feature.toLowerCase()}</strong> feature. This section
              will be available in a future update of UniComms.
            </p>

            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
                What&apos;s Available Now
              </h3>
              <ul className="text-blue-700 dark:text-blue-300 space-y-2">
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Dashboard with course overview and statistics
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Announcements and important updates
                </li>
                <li className="flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Responsive design for all devices
                </li>
              </ul>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleBackToDashboard}
                className="px-8 py-3 text-lg"
              >
                <svg
                  className="w-5 h-5 mr-2"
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

              <Button
                variant="outline"
                onClick={() => router.push("/student/announcements")}
                className="px-8 py-3 text-lg"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
                  />
                </svg>
                View Announcements
              </Button>
            </div>

            {/* Footer Note */}
            <div className="mt-12 pt-8 border-t border-theme-primary">
              <p className="text-sm text-theme-tertiary">
                Have suggestions for the {feature.toLowerCase()} feature?
                <br />
                <span className="text-blue-600 dark:text-blue-400 font-medium">
                  Contact your system administrator for feedback.
                </span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
