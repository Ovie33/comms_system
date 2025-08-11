import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-theme-primary flex flex-col">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background:
            "linear-gradient(to bottom right, var(--bg-secondary), var(--bg-tertiary))",
        }}
      ></div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center">
        {children}
      </div>

      {/* Footer */}
      <div className="relative z-10 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <p className="text-xs text-theme-tertiary">
              © 2024 UniComms. All rights reserved. | University Communication
              System
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
