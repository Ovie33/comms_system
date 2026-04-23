// ============================================================================
// DUMMY DATABASE - Centralized Data Store
// ============================================================================
// This file contains all dummy data for the uni-comms-system
// It will be replaced with real database connections in production

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "student" | "lecturer";
  createdAt: string;
  updatedAt: string;
}

export interface Admin extends User {
  role: "admin";
  adminId: string;
  department: string;
  permissions: string[];
}

export interface Student extends User {
  role: "student";
  studentId: string;
  enrolledCourses: string[]; // Course IDs
  currentCGPA: number;
  completedCredits: number;
  totalCredits: number;
  academicYear: string;
  major: string;
}

export interface Lecturer extends User {
  role: "lecturer";
  lecturerId: string;
  department: string;
  courses: string[]; // Course IDs they teach
  officeHours: string;
  officeLocation: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  description: string;
  credits: number;
  instructorId: string; // Lecturer ID
  enrolledStudents: string[]; // Student IDs
  semester: string;
  academicYear: string;
  schedule: {
    day: string;
    time: string;
    location: string;
  }[];
}

export interface Announcement {
  id: number;
  title: string;
  date: string;
  description: string;
  course: string;
  priority: "high" | "medium" | "low";
  author: string;
  authorId: string;
  fullContent: string;
  status?: "draft" | "published" | "archived";
  attachments?: {
    name: string;
    size: string;
  }[];
  createdAt: string;
  updatedAt: string;
}

export interface Activity {
  id: number;
  type: "announcement" | "user" | "course" | "assignment" | "grade";
  action: string;
  title: string;
  user: string;
  userId: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  courseId: string;
  dueDate: string;
  totalPoints: number;
  status: "upcoming" | "active" | "overdue" | "completed";
  submissions: {
    studentId: string;
    submittedAt?: string;
    grade?: number;
    feedback?: string;
  }[];
}

export interface Grade {
  id: string;
  studentId: string;
  courseId: string;
  assignmentId?: string;
  examId?: string;
  type: "assignment" | "exam" | "quiz" | "project";
  points: number;
  totalPoints: number;
  percentage: number;
  letterGrade: string;
  feedback?: string;
  gradedAt: string;
  gradedBy: string;
}

// ============================================================================
// SYSTEM STATISTICS
// ============================================================================

export interface SystemStats {
  totalStudents: number;
  totalLecturers: number;
  totalAdmins: number;
  totalCourses: number;
  totalAnnouncements: number;
  pendingApprovals: number;
  activeCourses: number;
  systemUptime: string;
  lastUpdated: string;
}

// ============================================================================
// DUMMY DATA
// ============================================================================

// System Statistics
export const systemStats: SystemStats = {
  totalStudents: 1247,
  totalLecturers: 89,
  totalAdmins: 5,
  totalCourses: 156,
  totalAnnouncements: 156,
  pendingApprovals: 12,
  activeCourses: 45,
  systemUptime: "99.8%",
  lastUpdated: new Date().toISOString(),
};

// Users Data
export const admins: Admin[] = [
  {
    id: "admin-001",
    name: "Dr. Sarah Wilson",
    email: "sarah.wilson@university.edu",
    role: "admin",
    adminId: "AD2024001",
    department: "Information Technology",
    permissions: [
      "manage_users",
      "manage_courses",
      "manage_announcements",
      "view_reports",
    ],
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
  },
];

export const students: Student[] = [
  {
    id: "student-001",
    name: "Alex Johnson",
    email: "alex.johnson@student.university.edu",
    role: "student",
    studentId: "ST2024001",
    enrolledCourses: ["course-001", "course-002", "course-003"],
    currentCGPA: 3.75,
    completedCredits: 45,
    totalCredits: 120,
    academicYear: "2024",
    major: "Computer Science",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
  },
];

export const lecturers: Lecturer[] = [
  {
    id: "lecturer-001",
    name: "Dr. Sarah Wilson",
    email: "sarah.wilson@university.edu",
    role: "lecturer",
    lecturerId: "LC2024001",
    department: "Computer Science",
    courses: ["course-001"],
    officeHours: "Mon-Wed 2:00-4:00 PM",
    officeLocation: "CS Building, Room 301",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "lecturer-002",
    name: "Prof. Michael Chen",
    email: "michael.chen@university.edu",
    role: "lecturer",
    lecturerId: "LC2024002",
    department: "Mathematics",
    courses: ["course-002"],
    officeHours: "Tue-Thu 1:00-3:00 PM",
    officeLocation: "Math Building, Room 205",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "lecturer-003",
    name: "Dr. Emily Rodriguez",
    email: "emily.rodriguez@university.edu",
    role: "lecturer",
    lecturerId: "LC2024003",
    department: "English",
    courses: ["course-003"],
    officeHours: "Mon-Fri 10:00-12:00 PM",
    officeLocation: "Humanities Building, Room 150",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
  },
];

// Courses Data
export const courses: Course[] = [
  {
    id: "course-001",
    code: "CS101",
    name: "Introduction to Computer Science",
    description: "Fundamental concepts of computer science and programming",
    credits: 3,
    instructorId: "lecturer-001",
    enrolledStudents: ["student-001"],
    semester: "Spring",
    academicYear: "2024",
    schedule: [
      {
        day: "Monday",
        time: "10:00-11:30 AM",
        location: "CS Building, Room 101",
      },
      {
        day: "Wednesday",
        time: "10:00-11:30 AM",
        location: "CS Building, Room 101",
      },
    ],
  },
  {
    id: "course-002",
    code: "MATH201",
    name: "Calculus II",
    description: "Advanced calculus concepts including integration and series",
    credits: 4,
    instructorId: "lecturer-002",
    enrolledStudents: ["student-001"],
    semester: "Spring",
    academicYear: "2024",
    schedule: [
      {
        day: "Tuesday",
        time: "9:00-10:30 AM",
        location: "Math Building, Room 201",
      },
      {
        day: "Thursday",
        time: "9:00-10:30 AM",
        location: "Math Building, Room 201",
      },
    ],
  },
  {
    id: "course-003",
    code: "ENG102",
    name: "Academic Writing",
    description:
      "Advanced writing skills for academic and professional contexts",
    credits: 3,
    instructorId: "lecturer-003",
    enrolledStudents: ["student-001"],
    semester: "Spring",
    academicYear: "2024",
    schedule: [
      {
        day: "Monday",
        time: "2:00-3:30 PM",
        location: "Humanities Building, Room 120",
      },
      {
        day: "Friday",
        time: "2:00-3:30 PM",
        location: "Humanities Building, Room 120",
      },
    ],
  },
];

// Announcements Data
export const announcements: Announcement[] = [
  {
    id: 1,
    title: "Midterm Exam Schedule Released",
    date: "2024-01-15",
    description:
      "The midterm examination schedule for all courses has been published. Please check your course pages for specific dates and times. Make sure to arrive 15 minutes early and bring your student ID.",
    course: "CS101",
    priority: "high",
    author: "Dr. Sarah Wilson",
    authorId: "lecturer-001",
    status: "published",
    fullContent: `
      <h3>Important Information</h3>
      <p>The midterm examination schedule for all courses has been published and is now available on the student portal. Please review the schedule carefully and note the following important details:</p>

      <h4>Exam Guidelines:</h4>
      <ul>
        <li>Arrive 15 minutes before your scheduled exam time</li>
        <li>Bring your student ID and required materials</li>
        <li>Electronic devices are not permitted unless specified</li>
        <li>Late arrivals may not be accommodated</li>
      </ul>

      <h4>What to Expect:</h4>
      <p>Each exam will be held in the designated classroom as listed in your course schedule. If you have any conflicts or special accommodations needed, please contact the Student Services office immediately.</p>

      <h4>Preparation Tips:</h4>
      <ul>
        <li>Review all course materials and lecture notes</li>
        <li>Attend review sessions if offered by your instructors</li>
        <li>Form study groups with classmates</li>
        <li>Get adequate rest before exam day</li>
      </ul>

      <p>Good luck with your preparations!</p>
    `,
    attachments: [
      { name: "Exam_Schedule_Spring2024.pdf", size: "245 KB" },
      { name: "Exam_Guidelines.pdf", size: "156 KB" },
    ],
    createdAt: "2024-01-15T08:00:00Z",
    updatedAt: "2024-01-15T08:00:00Z",
  },
  {
    id: 2,
    title: "Library Extended Hours",
    date: "2024-01-14",
    description:
      "The university library will be open 24/7 during the examination period starting next week. Additional study spaces have been made available on the second floor. Please maintain quiet study environment for all students.",
    course: "General",
    priority: "medium",
    author: "Library Administration",
    authorId: "admin-001",
    status: "published",
    fullContent: `
      <h3>Extended Library Hours During Exam Period</h3>
      <p>To support students during the upcoming examination period, the university library will extend its operating hours to 24/7, starting Monday, January 22nd through Friday, February 2nd.</p>

      <h4>Additional Resources:</h4>
      <ul>
        <li>Extra study spaces on the second floor</li>
        <li>Extended computer lab hours</li>
        <li>Additional printing stations</li>
        <li>Quiet study zones clearly marked</li>
      </ul>

      <h4>Library Rules During Extended Hours:</h4>
      <ul>
        <li>Student ID required for entry after 10 PM</li>
        <li>Maintain quiet study environment</li>
        <li>Food and drinks allowed in designated areas only</li>
        <li>Group study rooms available by reservation</li>
      </ul>

      <p>We wish all students the best of luck with their studies and examinations!</p>
    `,
    createdAt: "2024-01-14T09:00:00Z",
    updatedAt: "2024-01-14T09:00:00Z",
  },
  {
    id: 3,
    title: "Academic Writing Workshop",
    date: "2024-01-13",
    description:
      "Join us for a comprehensive academic writing workshop designed to improve your research and writing skills. The workshop will cover citation styles, research methods, and effective writing techniques. Open to all students.",
    course: "ENG102",
    priority: "medium",
    author: "Dr. Emily Rodriguez",
    authorId: "lecturer-003",
    status: "published",
    fullContent: `
      <h3>Academic Writing Workshop Series</h3>
      <p>Enhance your academic writing skills with our comprehensive workshop series. These sessions are designed to help students at all levels improve their research and writing capabilities.</p>

      <h4>Workshop Topics:</h4>
      <ul>
        <li>Research methodology and source evaluation</li>
        <li>Citation styles (APA, MLA, Chicago)</li>
        <li>Thesis development and argumentation</li>
        <li>Effective paragraph structure</li>
        <li>Revision and editing techniques</li>
      </ul>

      <h4>Schedule:</h4>
      <p><strong>Dates:</strong> January 18th, 19th, and 20th<br>
      <strong>Time:</strong> 3:00-5:00 PM<br>
      <strong>Location:</strong> Humanities Building, Room 150</p>

      <h4>Registration Information:</h4>
      <p><strong>Deadline:</strong> January 20th, 2024<br>
      <strong>Cost:</strong> Free for enrolled students<br>
      <strong>Capacity:</strong> Limited to 25 students per session</p>

      <p>To register, please email me with your name, student ID, and preferred sessions. Priority will be given to students enrolled in ENG102.</p>
    `,
    attachments: [{ name: "Workshop_Syllabus.pdf", size: "234 KB" }],
    createdAt: "2024-01-13T10:00:00Z",
    updatedAt: "2024-01-13T10:00:00Z",
  },
  {
    id: 4,
    title: "Guest Lecture: AI in Modern Computing",
    date: "2024-01-12",
    description:
      "Join us for an exciting guest lecture by Dr. Amanda Foster from MIT on 'Artificial Intelligence in Modern Computing Applications'. The lecture will be held in the main auditorium on January 18th at 2:00 PM.",
    course: "CS101",
    priority: "low",
    author: "Dr. Sarah Wilson",
    authorId: "lecturer-001",
    status: "published",
    fullContent: `
      <h3>Special Guest Lecture Announcement</h3>
      <p>We are excited to announce a special guest lecture by Dr. Amanda Foster from MIT's Computer Science and Artificial Intelligence Laboratory (CSAIL).</p>

      <h4>Lecture Details:</h4>
      <p><strong>Topic:</strong> "Artificial Intelligence in Modern Computing Applications"<br>
      <strong>Speaker:</strong> Dr. Amanda Foster, MIT CSAIL<br>
      <strong>Date:</strong> January 18th, 2024<br>
      <strong>Time:</strong> 2:00-3:30 PM<br>
      <strong>Location:</strong> Main Auditorium, University Center</p>

      <h4>About the Speaker:</h4>
      <p>Dr. Foster is a renowned researcher in artificial intelligence and machine learning, with over 15 years of experience in the field. She has published numerous papers on neural networks, natural language processing, and computer vision.</p>

      <h4>What You'll Learn:</h4>
      <ul>
        <li>Current trends in AI and machine learning</li>
        <li>Real-world applications of AI in various industries</li>
        <li>Career opportunities in AI research and development</li>
        <li>Q&A session with the speaker</li>
      </ul>

      <p>This lecture is open to all students, but seating is limited. Please arrive early to secure your spot!</p>
    `,
    attachments: [{ name: "Speaker_Bio_Dr_Foster.pdf", size: "178 KB" }],
    createdAt: "2024-01-12T11:00:00Z",
    updatedAt: "2024-01-12T11:00:00Z",
  },
];

// Recent Activities Data
export const recentActivities: Activity[] = [
  {
    id: 1,
    type: "announcement" as const,
    action: "created",
    title: "Midterm Exam Schedule Released",
    user: "Prof. Michael Chen",
    userId: "lecturer-002",
    timestamp: "2 hours ago",
    metadata: { announcementId: 1, courseId: "course-001" },
  },
  {
    id: 2,
    type: "user" as const,
    action: "registered",
    title: "New student registration",
    user: "Alex Johnson",
    userId: "student-001",
    timestamp: "4 hours ago",
    metadata: { studentId: "ST2024001" },
  },
  {
    id: 3,
    type: "course" as const,
    action: "updated",
    title: "CS101 syllabus updated",
    user: "Dr. Emily Rodriguez",
    userId: "lecturer-003",
    timestamp: "6 hours ago",
    metadata: { courseId: "course-001" },
  },
  {
    id: 4,
    type: "announcement" as const,
    action: "approved",
    title: "Library Extended Hours",
    user: "Library Administration",
    userId: "admin-001",
    timestamp: "1 day ago",
    metadata: { announcementId: 2 },
  },
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

// User Management
export function getUserById(id: string): User | undefined {
  const allUsers = [...admins, ...students, ...lecturers];
  return allUsers.find((user) => user.id === id);
}

export function getUserByRole(role: "admin" | "student" | "lecturer"): User[] {
  switch (role) {
    case "admin":
      return admins;
    case "student":
      return students;
    case "lecturer":
      return lecturers;
    default:
      return [];
  }
}

// Course Management
export function getCourseById(id: string): Course | undefined {
  return courses.find((course) => course.id === id);
}

export function getCoursesByInstructor(instructorId: string): Course[] {
  return courses.filter((course) => course.instructorId === instructorId);
}

export function getCoursesByStudent(studentId: string): Course[] {
  return courses.filter((course) =>
    course.enrolledStudents.includes(studentId)
  );
}

// Announcement Management
export function getAnnouncementById(id: number): Announcement | undefined {
  return announcements.find((announcement) => announcement.id === id);
}

export function getRecentAnnouncements(limit: number = 5): Announcement[] {
  return announcements
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, limit);
}

export function getAnnouncementsByCourse(courseCode: string): Announcement[] {
  return announcements.filter(
    (announcement) => announcement.course === courseCode
  );
}

// Activity Management
export function getRecentActivities(limit: number = 10): Activity[] {
  return recentActivities.slice(0, limit);
}

// Statistics
export function getSystemStatistics(): SystemStats {
  return {
    ...systemStats,
    totalStudents: students.length,
    totalLecturers: lecturers.length,
    totalAdmins: admins.length,
    totalCourses: courses.length,
    totalAnnouncements: announcements.length,
    lastUpdated: new Date().toISOString(),
  };
}

// Student-specific functions
export function getStudentData(studentId: string) {
  const student = students.find((s) => s.studentId === studentId);
  if (!student) return null;

  const enrolledCourses = getCoursesByStudent(student.id);
  const recentAnnouncements = getRecentAnnouncements(3);

  return {
    ...student,
    enrolledCourses: enrolledCourses.map((course) => ({
      id: course.id,
      code: course.code,
      name: course.name,
      instructor:
        lecturers.find((l) => l.id === course.instructorId)?.name || "Unknown",
      credits: course.credits,
      progress: Math.floor(Math.random() * 40) + 60, // Random progress between 60-100%
    })),
    recentAnnouncements,
    statistics: {
      totalCourses: enrolledCourses.length,
      currentCGPA: student.currentCGPA,
      completedCredits: student.completedCredits,
      totalCredits: student.totalCredits,
      upcomingAssignments: Math.floor(Math.random() * 5) + 1,
      pendingGrades: Math.floor(Math.random() * 3) + 1,
    },
  };
}

// Admin-specific functions
export function getAdminData(adminId: string) {
  const admin = admins.find((a) => a.adminId === adminId);
  if (!admin) return null;

  return {
    ...admin,
    statistics: getSystemStatistics(),
    recentActivity: getRecentActivities(5),
  };
}
