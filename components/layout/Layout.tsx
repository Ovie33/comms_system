"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import {
  SidebarProvider,
  useSidebar,
} from "@/components/providers/SidebarProvider";

interface LayoutProps {
  children: React.ReactNode;
  userName: string;
  userId: string;
  role: "student" | "admin";
  showWelcome?: boolean;
}

function LayoutContent({
  children,
  userName,
  userId,
  role,
  showWelcome = true,
}: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isCollapsed, toggleCollapse } = useSidebar();

  return (
    <div className="h-screen flex bg-theme-primary">
      {/* Sidebar */}
      <Sidebar
        userName={userName}
        userId={userId}
        role={role}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isCollapsed={isCollapsed}
        onToggleCollapse={toggleCollapse}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile header */}
        <div className="lg:hidden bg-theme-card border-b border-theme-primary px-4 py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-md text-theme-tertiary hover:text-theme-secondary hover:bg-theme-secondary"
            >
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
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">UC</span>
              </div>
            </div>
            <ThemeToggle />
          </div>
          {showWelcome && (
            <div className="mt-3 pt-3 border-t border-theme-primary">
              <h1 className="text-lg font-semibold text-theme-primary">
                Welcome back, {userName}!
              </h1>
              <p className="text-sm text-theme-secondary">
                {role === "admin"
                  ? "System Administrator - Manage your university system."
                  : "Here's what's happening in your courses today."}
              </p>
            </div>
          )}
        </div>

        {/* Desktop header */}
        <div className="hidden lg:block bg-theme-card border-b border-theme-primary fixed top-0 left-0 right-0 z-10">
          <div
            className={`transition-all duration-300 ${
              isCollapsed ? "lg:ml-16" : "lg:ml-64"
            }`}
          >
            <div className="px-6 py-4 flex items-center justify-between">
              {showWelcome && (
                <div>
                  <h1 className="text-xl font-semibold text-theme-primary">
                    Welcome back, {userName}!
                  </h1>
                  <p className="text-sm text-theme-secondary">
                    {role === "admin"
                      ? "System Administrator - Manage your university system."
                      : "Here's what's happening in your courses today."}
                  </p>
                </div>
              )}
              <div className="ml-auto">
                <ThemeToggle />
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto pt-20">{children}</main>
      </div>
    </div>
  );
}

export function Layout(props: LayoutProps) {
  return (
    <SidebarProvider>
      <LayoutContent {...props} />
    </SidebarProvider>
  );
}
