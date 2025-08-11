import Link from "next/link";
import { Announcement } from "@/lib/data/dummyDatabase";

interface AnnouncementCardProps {
  announcement: Announcement;
  variant?: "compact" | "full";
  clickable?: boolean;
}

const priorityColors = {
  high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
  medium:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};

export function AnnouncementCard({
  announcement,
  variant = "compact",
  clickable = true,
}: AnnouncementCardProps) {
  if (variant === "compact") {
    const content = (
      <div className="border-l-4 border-blue-500 pl-3 py-2 hover:bg-theme-secondary transition-colors duration-200 rounded-r-lg">
        <div className="flex items-center justify-between mb-1">
          <h4 className="font-medium text-theme-primary text-sm">
            {announcement.title}
          </h4>
          {announcement.priority === "high" && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
              High
            </span>
          )}
        </div>
        <p className="text-xs text-theme-secondary mb-2">
          {announcement.course} •{" "}
          {new Date(announcement.date).toLocaleDateString()}
        </p>
        <p className="text-sm text-theme-secondary line-clamp-2">
          {announcement.description}
        </p>
        {clickable && (
          <p className="text-xs text-blue-600 dark:text-blue-400 mt-2 font-medium">
            Click to read more →
          </p>
        )}
      </div>
    );

    if (clickable) {
      return (
        <Link
          href={`/student/announcements/${announcement.id}`}
          className="block"
        >
          {content}
        </Link>
      );
    }

    return content;
  }

  const fullContent = (
    <div className="bg-theme-card border-theme-primary rounded-lg shadow-sm border p-3 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-1">
            <h2 className="text-xl font-semibold text-theme-primary">
              {announcement.title}
            </h2>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                priorityColors[announcement.priority]
              }`}
            >
              {announcement.priority.charAt(0).toUpperCase() +
                announcement.priority.slice(1)}
            </span>
          </div>
          <div className="flex flex-col space-y-2 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-4 text-sm text-theme-secondary mb-2">
            <span className="flex items-center">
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
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              {new Date(announcement.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            {announcement.author && (
              <span className="flex items-center">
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
                {announcement.author}
              </span>
            )}
            <span className="flex items-center">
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
              {announcement.course}
            </span>
          </div>
        </div>
      </div>
      <p className="text-theme-secondary leading-relaxed">
        {announcement.description}
      </p>
      {clickable && (
        <p className="text-sm text-blue-600 dark:text-blue-400 mt-4 font-medium">
          Click to read full announcement →
        </p>
      )}
    </div>
  );

  if (clickable) {
    return (
      <Link
        href={`/student/announcements/${announcement.id}`}
        className="block"
      >
        {fullContent}
      </Link>
    );
  }

  return fullContent;
}
