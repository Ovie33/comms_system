import Link from "next/link";

export default function Home() {
  return (
    <div
      className="min-h-screen bg-theme-primary"
      style={{
        background:
          "linear-gradient(to bottom right, var(--bg-secondary), var(--bg-tertiary))",
      }}
    >
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-theme-primary mb-6">
            University Communication System
          </h1>
          <p className="text-xl text-theme-secondary mb-12 max-w-2xl mx-auto">
            Connect, communicate, and stay informed with your university
            community.
          </p>

          {/* Authentication Links */}
          <div className="mb-12">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/login"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
              >
                Sign In
              </Link>
              <Link
                href="/auth/register"
                className="bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white px-8 py-3 rounded-lg font-semibold border border-gray-300 dark:border-gray-600 transition-colors duration-200"
              >
                Create Account
              </Link>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Link
              href="/auth/login"
              className="bg-theme-card border-theme-primary p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border"
            >
              <div className="text-blue-600 dark:text-blue-400 mb-4">
                <svg
                  className="w-12 h-12 mx-auto"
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
              <h3 className="text-xl font-semibold text-theme-primary mb-2">
                Student Portal
              </h3>
              <p className="text-theme-secondary">
                Access your courses, announcements, and academic information.
              </p>
            </Link>

            <div className="bg-theme-card border-theme-primary p-8 rounded-xl shadow-lg border opacity-75">
              <div className="text-green-600 dark:text-green-400 mb-4">
                <svg
                  className="w-12 h-12 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-theme-primary mb-2">
                Lecturer Portal
              </h3>
              <p className="text-theme-secondary">
                Manage courses, post announcements, and communicate with
                students.
              </p>
              <p className="text-sm text-theme-tertiary mt-2">(Coming Soon)</p>
            </div>

            <Link
              href="/admin"
              className="bg-theme-card border-theme-primary p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border"
            >
              <div className="text-red-600 dark:text-red-400 mb-4">
                <svg
                  className="w-12 h-12 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-theme-primary mb-2">
                Admin Portal
              </h3>
              <p className="text-theme-secondary">
                System administration, user management, and platform oversight.
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
