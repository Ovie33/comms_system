import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: number | string;
  icon: ReactNode;
  trend?: string;
  trendUp?: boolean;
}

export function StatCard({ title, value, icon, trend, trendUp }: StatCardProps) {
  return (
    <div className="bg-theme-card rounded-lg border border-theme-primary p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-theme-secondary">{title}</p>
          <p className="text-2xl font-bold text-theme-primary mt-1">{value}</p>
          {trend && (
            <div className="flex items-center mt-2">
              {trendUp ? (
                <svg
                  className="w-4 h-4 text-green-500 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 17l9.2-9.2M17 17V7H7"
                  />
                </svg>
              ) : (
                <svg
                  className="w-4 h-4 text-orange-500 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              )}
              <span
                className={`text-xs font-medium ${
                  trendUp ? "text-green-600" : "text-orange-600"
                }`}
              >
                {trend}
              </span>
            </div>
          )}
        </div>
        <div className="text-theme-tertiary">{icon}</div>
      </div>
    </div>
  );
}
