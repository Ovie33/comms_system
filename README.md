# 🎓 University Communication System

A full-stack web application that centralises communication between university students and administrators. Built with **Next.js 15**, **Supabase**, and **Tailwind CSS v4**.

---

## ✨ Features

### Student Portal
- **Dashboard** — at-a-glance view of enrolled courses, CGPA, credits progress, and upcoming assignments.
- **Announcements** — browse and search published announcements filtered by course or priority.
- **Courses, Grades, Schedule & Assignments** — dedicated pages for each area of academic life.

### Admin Portal
- **Dashboard** — platform-wide statistics (total students, lecturers, announcements, pending approvals, active courses, system uptime) plus a recent-activity feed.
- **Announcement management** — create, update, and delete announcements with rich content, attachments, and priority levels.
- **Automatic email notifications** — when an announcement is published, enrolled students receive a beautifully formatted HTML email via Nodemailer (Ethereal in dev) or Supabase Edge Functions (production).

### Authentication
- Email/password registration and login via Supabase Auth.
- Password reset and forgot-password flows.
- Role-based access control enforced in **Next.js Middleware** (`admin` / `student`).
- Sessions are managed server-side with `@supabase/ssr`.

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 15](https://nextjs.org) (App Router, Turbopack) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Database & Auth | [Supabase](https://supabase.com) (PostgreSQL + Auth) |
| Email (dev) | Nodemailer + [Ethereal](https://ethereal.email) |
| Email (prod) | Supabase Edge Functions |
| Linting | ESLint 9 + `eslint-config-next` |

---

## 📁 Project Structure

```
comms_system/
├── app/
│   ├── page.tsx                  # Public landing page
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles & design tokens
│   ├── admin/                    # Admin portal
│   │   ├── page.tsx              # Admin dashboard
│   │   ├── announcements/        # Announcements list & create pages
│   │   └── coming-soon/          # Placeholder for upcoming features
│   ├── student/                  # Student portal
│   │   ├── page.tsx              # Student dashboard
│   │   ├── announcements/        # Announcement viewer
│   │   ├── courses/
│   │   ├── grades/
│   │   ├── assignments/
│   │   ├── schedule/
│   │   └── coming-soon/
│   ├── auth/                     # Auth pages
│   │   ├── login/
│   │   ├── register/
│   │   ├── forgot-password/
│   │   └── reset-password/
│   └── api/                      # API Routes
│       ├── announcements/        # GET (list), POST (create), PUT (update), DELETE
│       ├── auth/                 # login / logout / register / session
│       └── seed-announcements/   # Dev seeding endpoint
├── components/
│   ├── admin/                    # StatCard, RecentActivityCard, etc.
│   ├── student/                  # CourseCard, AnnouncementCard, StatCard
│   ├── layout/                   # Shared Layout, Sidebar, Header
│   ├── ui/                       # Primitive components (Button, Card, …)
│   └── providers/                # SidebarProvider context
├── hooks/
│   └── useData.ts                # useStudentData, useAdminData, useAnnouncements
├── lib/
│   ├── supabase/
│   │   ├── client.ts             # Browser Supabase client
│   │   ├── server.ts             # Server-side Supabase client (cookie-based)
│   │   └── admin.ts              # Service-role admin client
│   ├── email/
│   │   ├── emailService.ts       # Email sending logic & HTML templates
│   │   └── templates.ts          # Additional email templates
│   ├── data/                     # Static / seed data helpers
│   └── types.ts                  # Shared TypeScript types
└── middleware.ts                  # Auth & role-based route protection
```

---

## 🛡️ Route Protection

`middleware.ts` intercepts every request (except static assets and `/api/auth`) and enforces:

| Route prefix | Requires | Redirect if denied |
|---|---|---|
| `/admin`, `/api/admin`, `/api/announcements/create\|update\|delete` | `role === "admin"` | `/student` or `/auth/login` |
| `/student`, `/api/student` | `role === "student"` | `/admin` or `/auth/login` |
| All other protected routes | Any authenticated user | `/auth/login` |

User identity is injected into API route headers as `x-user-id`, `x-user-role`, and `x-user-email`.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- A **Supabase** project ([create one free](https://supabase.com))
- *(Optional, dev only)* An [Ethereal](https://ethereal.email/create) email account for testing email delivery

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd comms_system
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>

# App URL (used in email links)
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Ethereal (dev email preview – generate at https://ethereal.email/create)
ETHEREAL_USER=<your-ethereal-user>
ETHEREAL_PASS=<your-ethereal-pass>
```

> **Never commit `.env.local` to version control.** It is already listed in `.gitignore`.

### 3. Set Up the Database

In your Supabase project run the following SQL (adjust as needed):

```sql
-- Users / profiles table
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  name text,
  email text,
  role text check (role in ('student', 'admin', 'lecturer'))
);

-- Announcements table
create table announcements (
  id serial primary key,
  title text not null,
  description text,
  content text,
  course text default 'General',
  priority text check (priority in ('high', 'medium', 'low')) default 'medium',
  status text check (status in ('published', 'draft')) default 'draft',
  author_id uuid references profiles(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Course enrollments (for course-targeted emails)
create table course_enrollments (
  id serial primary key,
  student_id uuid references profiles(id),
  course_code text not null
);
```

Enable **Row Level Security** as appropriate for your use case.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The landing page links to the Student Portal, Admin Portal, and auth pages.

---

## 📬 Email Notifications

When an admin publishes an announcement:

1. The API fetches all student emails enrolled in the relevant course (or all students for `General` announcements).
2. **Development** — sends via Nodemailer to Ethereal SMTP; a preview URL is logged to the console.
3. **Production** — calls the Supabase Edge Function `send-announcement-email` with the HTML/text payload.

---

## 📡 API Reference

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Create a new user account |
| `POST` | `/api/auth/login` | Sign in and create a session |
| `POST` | `/api/auth/logout` | Destroy the current session |
| `GET` | `/api/auth/session` | Return the current session & user |

### Announcements

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/announcements` | List announcements (paginated, filterable) |
| `POST` | `/api/announcements/create` | Create a new announcement (admin only) |
| `PUT` | `/api/announcements/[id]` | Update an announcement (admin only) |
| `DELETE` | `/api/announcements/[id]` | Delete an announcement (admin only) |

**GET `/api/announcements` query params:**

| Param | Type | Default | Description |
|---|---|---|---|
| `page` | number | `1` | Page number |
| `limit` | number | `10` | Results per page |
| `course` | string | – | Filter by course code |
| `priority` | string | – | `high` / `medium` / `low` |
| `status` | string | `published` | `published` / `draft` |
| `search` | string | – | Full-text search on title, description, content |

---

## 🛠️ Available Scripts

```bash
npm run dev      # Start dev server with Turbopack (http://localhost:3000)
npm run build    # Build the production bundle
npm run start    # Start the production server
npm run lint     # Run ESLint
```

---

## 🗺️ Roadmap

- [ ] Lecturer Portal (course management, posting announcements)
- [ ] User management panel (admin)
- [ ] Reporting & analytics dashboard
- [ ] In-app notifications (real-time via Supabase Realtime)
- [ ] File attachment uploads for announcements

---

## 📄 License

This project is private and not currently open-sourced.
