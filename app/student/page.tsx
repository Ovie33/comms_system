"use client";

import { Layout } from "@/components/layout/Layout";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CourseCard } from "@/components/student/CourseCard";
import { AnnouncementCard } from "@/components/student/AnnouncementCard";
import { StatCard } from "@/components/student/StatCard";
import { useSidebar } from "@/components/providers/SidebarProvider";
import { useStudentData, useAnnouncements } from "@/hooks/useData";
import type { Announcement } from "@/lib/data/dummyDatabase";

function DashboardContent() {
  const { isCollapsed } = useSidebar();
  const { studentData: studentInfo, loading: studentLoading } =
    useStudentData("ST2024001");
  const { announcements, loading: announcementsLoading } = useAnnouncements();

  const loading = studentLoading || announcementsLoading;

  const studentData =
    studentInfo && announcements
      ? {
          ...studentInfo,
          enrolledCourses: [
            {
              id: 1,
              code: "CSC101",
              name: "Introduction to Computer Science",
              instructor: "Dr. Smith",
              credits: 3,
              progress: 80,
            },
            {
              id: 2,
              code: "MTH101",
              name: "Calculus I",
              instructor: "Prof. Jones",
              credits: 4,
              progress: 75,
            },
            {
              id: 3,
              code: "PHY101",
              name: "General Physics I",
              instructor: "Dr. Williams",
              credits: 4,
              progress: 90,
            },
          ],
          recentAnnouncements: announcements.slice(0, 3),
          statistics: {
            totalCourses: 3,
            currentCGPA: 3.8,
            completedCredits: 90,
            totalCredits: 120,
            upcomingAssignments: 5,
            pendingGrades: 2,
          },
        }
      : null;
  const error = !studentData && !loading ? "Failed to load data" : null;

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

  if (error || !studentData) {
    return (
      <div className="p-4 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-600 dark:text-red-400 mb-2">
            Error loading dashboard
          </p>
          <p className="text-theme-secondary">
            {error || "Student data not found"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`p-4 transition-all duration-300 ${
        isCollapsed ? "lg:pl-6 lg:pr-6" : "lg:pl-4 lg:pr-4"
      }`}
    >
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatCard
          title="Total Courses"
          value={studentData.statistics.totalCourses}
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
          description="Currently enrolled"
        />
        <StatCard
          title="Current CGPA"
          value={studentData.statistics.currentCGPA.toFixed(2)}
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
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          }
          description="Out of 4.0"
          trend={{ value: 5.2, isPositive: true }}
        />
        <StatCard
          title="Credits Progress"
          value={`${studentData.statistics.completedCredits}/${studentData.statistics.totalCredits}`}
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
                d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
              />
            </svg>
          }
          description={`${Math.round(
            (studentData.statistics.completedCredits /
              studentData.statistics.totalCredits) *
              100
          )}% complete`}
        />
      </div>

      {/* Dashboard Content */}
      <div className="w-full max-w-none">
        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Enrolled Courses Section */}
          <div className="lg:col-span-2">
            <Card padding="none">
              <CardHeader>
                <h2 className="text-xl font-semibold text-theme-primary">
                  Enrolled Courses
                </h2>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {studentData.enrolledCourses.map((course: { id: number; code: string; name: string; instructor: string; credits: number; progress: number }) => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Announcements Section */}
          <div className="lg:col-span-1">
            <Card padding="none">
              <CardHeader>
                <h2 className="text-xl font-semibold text-theme-primary">
                  Recent Announcements
                </h2>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {studentData.recentAnnouncements.map((announcement: Announcement) => (
                    <AnnouncementCard
                      key={announcement.id}
                      announcement={announcement}
                      variant="compact"
                    />
                  ))}
                </div>
                <div className="mt-4">
                  <Button href="/student/announcements" fullWidth>
                    View All Announcements
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StudentDashboard() {
  return (
    <Layout
      userName="Student"
      userId="student"
      role="student"
      showWelcome={true}
    >
      <DashboardContent />
    </Layout>
  );
}
