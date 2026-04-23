"use client";

import { Layout } from "@/components/layout/Layout";
import { Card } from "@/components/ui/Card";
import { useSidebar } from "@/components/providers/SidebarProvider";
import { useAnnouncementById, useAdminData } from "@/hooks/useData";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";

export default function AdminAnnouncementDetailPage() {
  const params = useParams();
  const { adminData, loading: adminLoading } = useAdminData("AD2024001");
  const announcementId = parseInt(params.id as string);
  const { announcement, loading: announcementLoading } = useAnnouncementById(announcementId);

  if (adminLoading || announcementLoading) {
    return (
      <Layout
        userName="Loading..."
        userId="..."
        role="admin"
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

  if (!adminData) {
    return (
      <Layout
        userName="Admin"
        userId="AD2024001"
        role="admin"
        showWelcome={false}
      >
        <div className="p-4 text-center">
          <p className="text-red-600 dark:text-red-400">
            Error loading admin data
          </p>
        </div>
      </Layout>
    );
  }

  function AnnouncementDetailContent() {
    const { isCollapsed } = useSidebar();

    const getPriorityColor = (priority: string) => {
      switch (priority) {
        case "high":
          return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
        case "medium":
          return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
        case "low":
          return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
        default:
          return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";
      }
    };

    const getStatusColor = (status: string) => {
      switch (status) {
        case "published":
          return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
        case "draft":
          return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";
        case "archived":
          return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400";
        default:
          return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400";
      }
    };

    return (
      <div
        className={`p-2 sm:p-3 transition-all duration-300 ${
          isCollapsed ? "lg:pl-6 lg:pr-6" : "lg:pl-4 lg:pr-4"
        }`}
      >
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-theme-tertiary mb-3">
          <Link href="/admin" className="hover:text-theme-secondary">
            Dashboard
          </Link>
          <span>/</span>
          <Link
            href="/admin/announcements"
            className="hover:text-theme-secondary"
          >
            Announcements
          </Link>
          <span>/</span>
          <span className="text-theme-primary">View</span>
        </div>

        {/* Action Buttons */}
        <div className="mb-3 flex flex-col sm:flex-row gap-2">
          <Link
            href="/admin/announcements"
            className="inline-flex items-center px-3 py-2 bg-theme-secondary hover:bg-theme-tertiary text-theme-primary font-medium rounded-lg transition-colors"
          >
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
          </Link>
          <Link
            href={`/admin/announcements/${announcement.id}/edit`}
            className="inline-flex items-center px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
          >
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
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
            Edit Announcement
          </Link>
        </div>

        <div className="mx-auto">
          <Card padding="md">
            <div className="w-full max-w-none">
              {/* Announcement Header */}
              <div className="mb-3">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h1 className="text-2xl font-bold text-theme-primary mb-2">
                      {announcement.title}
                    </h1>
                    <div className="flex items-center space-x-3 mb-1">
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(
                          announcement.priority
                        )}`}
                      >
                        {announcement.priority.charAt(0).toUpperCase() +
                          announcement.priority.slice(1)}{" "}
                        Priority
                      </span>
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                          announcement.status
                        )}`}
                      >
                        {announcement.status.charAt(0).toUpperCase() +
                          announcement.status.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Metadata */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-theme-secondary rounded-lg">
                  <div>
                    <div className="flex items-center text-sm text-theme-tertiary mb-1">
                      <svg
                        className="w-4 h-4 mr-1"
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
                      Author
                    </div>
                    <div className="font-medium text-theme-primary">
                      {announcement.author}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center text-sm text-theme-tertiary mb-1">
                      <svg
                        className="w-4 h-4 mr-1"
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
                      Course
                    </div>
                    <div className="font-medium text-theme-primary">
                      {announcement.course}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center text-sm text-theme-tertiary mb-1">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4m-6 0h6m-6 0V7a1 1 0 00-1 1v9a2 2 0 002 2h4a2 2 0 002-2V8a1 1 0 00-1-1V7"
                        />
                      </svg>
                      Published
                    </div>
                    <div className="font-medium text-theme-primary">
                      {new Date(announcement.date).toLocaleDateString()}
                    </div>
                  </div>
                  {announcement.views && (
                    <div>
                      <div className="flex items-center text-sm text-theme-tertiary mb-1">
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                        Views
                      </div>
                      <div className="font-medium text-theme-primary">
                        {announcement.views}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Announcement Content */}
              <div className="prose prose-gray dark:prose-invert max-w-none mb-4">
                <div
                  dangerouslySetInnerHTML={{
                    __html: announcement.fullContent,
                  }}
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
                      {announcement.attachments.map((attachment: { name: string; size: string }, index: number) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-theme-secondary rounded-lg"
                        >
                          <div className="flex items-center">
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
                            <div>
                              <p className="font-medium text-theme-primary">
                                {attachment.name}
                              </p>
                              <p className="text-sm text-theme-tertiary">
                                {attachment.size}
                              </p>
                            </div>
                          </div>
                          <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition-colors">
                            Download
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              {/* Admin Metadata */}
              <div className="border-t border-theme-primary pt-4">
                <h3 className="text-lg font-semibold text-theme-primary mb-3">
                  Admin Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-theme-tertiary">Created:</span>
                    <span className="ml-2 text-theme-primary">
                      {new Date(announcement.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-theme-tertiary">Last Updated:</span>
                    <span className="ml-2 text-theme-primary">
                      {new Date(announcement.updatedAt).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <Layout
      userName={adminData.name}
      userId={adminData.adminId}
      role="admin"
      showWelcome={false}
    >
      <AnnouncementDetailContent />
    </Layout>
  );
}
