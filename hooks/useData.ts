import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase/client";

// Dummy student data
const dummyStudent = {
  name: "John Doe",
  studentId: "ST2024001",
  email: "john.doe@example.com",
  role: "student",
};

// Dummy announcements data
const dummyAnnouncements = [
  {
    id: "1",
    title: "Welcome to the new semester!",
    description:
      "We are excited to have you back. Please check the updated course schedules.",
    course: "General",
    status: "published",
    priority: "high",
    date: new Date().toISOString(),
    author: "Admin",
  },
  {
    id: "2",
    title: "Library Hours Update",
    description: "The library will be open from 8 AM to 10 PM on weekdays.",
    course: "General",
    status: "published",
    priority: "medium",
    date: new Date().toISOString(),
    author: "Librarian",
  },
];

// Dummy admin data
const dummyAdmin = {
  name: "Admin User",
  adminId: "AD2024001",
  email: "admin@example.com",
  role: "admin",
  statistics: {
    totalStudents: 1250,
    totalLecturers: 75,
    totalAnnouncements: 42,
    pendingApprovals: 3,
    activeCourses: 28,
    systemUptime: "99.9%",
  },
  recentActivity: [
    {
      id: 1,
      type: "announcement" as const,
      action: "published",
      title: "New announcement published: 'Welcome Week Schedule'",
      user: "Admin User",
      userId: "AD2024001",
      timestamp: new Date().toISOString(),
    },
    {
      id: 2,
      type: "user" as const,
      action: "registered",
      title: "New student registered: 'Alice Johnson'",
      user: "Admin User",
      userId: "AD2024001",
      timestamp: new Date().toISOString(),
    },
    {
      id: 3,
      type: "course" as const,
      action: "updated",
      title: "Course updated: 'Introduction to Computer Science'",
      user: "Admin User",
      userId: "AD2024001",
      timestamp: new Date().toISOString(),
    },
  ],
};

export function useAdminData(adminId: string) {
  const [adminData, setAdminData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      if (adminId === "AD2024001") {
        setAdminData(dummyAdmin);
      } else {
        setError("Admin not found");
      }
      setLoading(false);
    }, 500);
  }, [adminId]);

  return { adminData, loading, error };
}

export function useStudentData(studentId: string) {
  const [studentData, setStudentData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      setStudentData(dummyStudent);
      setLoading(false);
    }, 500);
  }, [studentId]);

  return { studentData, loading };
}

export function useAnnouncements() {
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAnnouncements() {
      try {
        const { data, error } = await supabase
          .from("announcements")
          .select("*")
          .eq("status", "published")
          .order("created_at", { ascending: false });

        if (error) {
          throw error;
        }
        setAnnouncements(data || []);
      } catch (error) {
        console.error("Error fetching announcements:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchAnnouncements();
  }, []);

  return { announcements, loading };
}

export function useAnnouncementById(id: number) {
  const [announcement, setAnnouncement] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAnnouncement() {
      if (isNaN(id)) {
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from("announcements")
          .select("*, fullContent:full_content")
          .eq("id", id)
          .single();

        if (error) {
          throw error;
        }
        setAnnouncement(data);
      } catch (error) {
        console.error(`Error fetching announcement with id ${id}:`, error);
      } finally {
        setLoading(false);
      }
    }

    fetchAnnouncement();
  }, [id]);

  return { announcement, loading };
}
