"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

function ComingSoonContent() {
  const searchParams = useSearchParams();
  const feature = searchParams.get("feature") || "Feature";

  const getFeatureIcon = (featureName: string) => {
    switch (featureName.toLowerCase()) {
      case "users":
        return (
          <svg
            className="w-16 h-16 mx-auto text-blue-600 dark:text-blue-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
            />
          </svg>
        );
      case "courses":
        return (
          <svg
            className="w-16 h-16 mx-auto text-purple-600 dark:text-purple-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
        );
      case "reports":
        return (
          <svg
            className="w-16 h-16 mx-auto text-orange-600 dark:text-orange-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
        );
      case "settings":
        return (
          <svg
            className="w-16 h-16 mx-auto text-gray-600 dark:text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        );
      default:
        return (
          <svg
            className="w-16 h-16 mx-auto text-blue-600 dark:text-blue-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        );
    }
  };

  const getFeatureDescription = (featureName: string) => {
    switch (featureName.toLowerCase()) {
      case "users":
        return "Comprehensive user management system for students, lecturers, and administrators. Manage user accounts, permissions, and access controls.";
      case "courses":
        return "Complete course management system. Create, edit, and organize courses, manage enrollments, and track academic progress.";
      case "reports":
        return "Advanced reporting and analytics dashboard. Generate insights on student performance, system usage, and institutional metrics.";
      case "settings":
        return "System configuration and administrative settings. Customize platform behavior, manage integrations, and configure security settings.";
      default:
        return "This feature is currently under development and will be available soon.";
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <Card>
          <CardContent className="text-center py-12">
            {getFeatureIcon(feature)}

            <h1 className="text-3xl font-bold text-black dark:text-white mt-6 mb-4">
              {feature} - Coming Soon
            </h1>

            <p className="text-lg text-black dark:text-gray-300 mb-8 leading-relaxed">
              {getFeatureDescription(feature)}
            </p>

            <div className="bg-yellow-200 dark:bg-yellow-900/20 border border-yellow-400 dark:border-yellow-800 rounded-lg p-4 mb-8">
              <div className="flex items-center justify-center mb-2">
                <svg
                  className="w-5 h-5 text-yellow-800 dark:text-yellow-400 mr-2"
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
                <span className="text-sm font-medium text-black dark:text-yellow-200">
                  Development Status
                </span>
              </div>
              <p className="text-sm text-black dark:text-yellow-300">
                We&apos;re working hard to bring you this feature. Stay tuned for
                updates!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => window.history.back()}
                variant="outline"
                className="px-6 py-2"
              >
                Go Back
              </Button>
              <Button
                onClick={() => (window.location.href = "/admin")}
                className="px-6 py-2"
              >
                Return to Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function AdminComingSoon() {
  return (
    <Layout
      userName="Dr. Sarah Wilson"
      userId="AD2024001"
      role="admin"
      showWelcome={false}
    >
      <Suspense fallback={<div>Loading...</div>}>
        <ComingSoonContent />
      </Suspense>
    </Layout>
  );
}
