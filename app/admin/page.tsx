"use client";

import { Layout } from "@/components/layout/Layout";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { StatCard } from "@/components/admin/StatCard";
import { RecentActivityCard } from "@/components/admin/RecentActivityCard";
import { useSidebar } from "@/components/providers/SidebarProvider";
import { useAdminData } from "@/hooks/useData";
import Link from "next/link";

function DashboardContent() {
  const { isCollapsed } = useSidebar();
  const { adminData, loading, error } = useAdminData("AD2024001");



  if (loading) {
    return (
      <div className="p-4 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-theme-secondary">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error || !adminData) {
    return (
      <div className="p-4 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-600 dark:text-red-400 mb-2">
            Error loading dashboard
          </p>
          <p className="text-theme-secondary">
            {error || "Admin data not found"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`p-4 transition-all duration-300 ${isCollapsed ? "lg:pl-6 lg:pr-6" : "lg:pl-4 lg:pr-4"
        }`}
    >
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 mb-6">
        <StatCard
          title="Total Students"
          value={adminData.statistics.totalStudents}
          icon={
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
              />
            </svg>
          }
          trend="+12 this month"
          trendUp={true}
        />
        <StatCard
          title="Total Lecturers"
          value={adminData.statistics.totalLecturers}
          icon={
            <svg
              className="w-6 h-6"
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
          }
          trend="+3 this month"
          trendUp={true}
        />
        <StatCard
          title="Total Announcements"
          value={adminData.statistics.totalAnnouncements}
          icon={
            <svg
              className="w-6 h-6"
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
          }
          trend="+8 this week"
          trendUp={true}
        />
        <StatCard
          title="Pending Approvals"
          value={adminData.statistics.pendingApprovals}
          icon={
            <svg
              className="w-6 h-6"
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
          }
          trend="Needs attention"
          trendUp={false}
        />
        <StatCard
          title="Active Courses"
          value={adminData.statistics.activeCourses}
          icon={
            <svg
              className="w-6 h-6"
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
          }
          trend="All active"
          trendUp={true}
        />
        <StatCard
          title="System Uptime"
          value={adminData.statistics.systemUptime}
          icon={
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          }
          trend="Excellent"
          trendUp={true}
        />
      </div>

      {/* Dashboard Content */}
      <div className="w-full max-w-none">
        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          {/* Quick Actions Section */}
          <Card padding="none" className="h-fit">
            <CardHeader>
              <h2 className="text-xl font-semibold text-theme-primary">
                Quick Actions
              </h2>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2 ">
                <Link
                  href="/admin/announcements/create"
                  className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors text-center"
                >
                  <div className="text-blue-600 dark:text-blue-400 mb-1">
                    <svg
                      className="w-6 h-6 mx-auto"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  </div>
                  <p className="text-xs font-medium text-theme-primary">
                    Create Announcement
                  </p>
                </Link>
                <Link
                  href="/admin/coming-soon?feature=Users"
                  className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors text-center"
                >
                  <div className="text-green-600 dark:text-green-400 mb-1">
                    <svg
                      className="w-6 h-6 mx-auto"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                      />
                    </svg>
                  </div>
                  <p className="text-xs font-medium text-theme-primary">
                    Manage Users
                  </p>
                </Link>
                <Link
                  href="/admin/coming-soon?feature=Courses"
                  className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors text-center"
                >
                  <div className="text-purple-600 dark:text-purple-400 mb-1">
                    <svg
                      className="w-6 h-6 mx-auto"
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
                  </div>
                  <p className="text-xs font-medium text-theme-primary">
                    Manage Courses
                  </p>
                </Link>
                <Link
                  href="/admin/coming-soon?feature=Reports"
                  className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors text-center"
                >
                  <div className="text-orange-600 dark:text-orange-400 mb-1">
                    <svg
                      className="w-6 h-6 mx-auto"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
                  </div>
                  <p className="text-xs font-medium text-theme-primary">
                    View Reports
                  </p>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity Section */}
          <Card padding="none">
            <CardHeader>
              <h2 className="text-xl font-semibold text-theme-primary">
                Recent Activity
              </h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {adminData.recentActivity.map((activity: any) => (
                  <RecentActivityCard key={activity.id} activity={activity} />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { adminData, loading } = useAdminData("AD2024001");

  if (loading || !adminData) {
    return (
      <Layout userName="Loading..." userId="..." role="admin">
        <div className="p-4 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-theme-secondary">Loading...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout userName={adminData.name} userId={adminData.adminId} role="admin">
      <DashboardContent />
    </Layout>
  );
}
