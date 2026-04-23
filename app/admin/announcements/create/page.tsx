"use client";

import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { useSidebar } from "@/components/providers/SidebarProvider";
import Link from "next/link";

function CreateAnnouncementContent() {
  const { isCollapsed } = useSidebar();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    content: "",
    course: "",
    priority: "medium",
    status: "draft",
    attachments: [] as File[],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData((prev) => ({
        ...prev,
        attachments: Array.from(e.target.files || []),
      }));
    }
  };

  const handleSubmit = async (
    e: React.FormEvent,
    saveAs: "draft" | "published"
  ) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/announcements/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          status: saveAs,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to save announcement");
      }

      const result = await response.json();

      alert(result.message || `Announcement ${saveAs} successfully!`);

      if (saveAs === "published") {
        window.location.href = "/admin/announcements";
      }
    } catch (error: unknown) {
      console.error("Error saving announcement:", error);
      const message = error instanceof Error ? error.message : "Unknown error";
      alert(`Error saving announcement: ${message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`p-4 transition-all duration-300 ${
        isCollapsed ? "lg:pl-6 lg:pr-6" : "lg:pl-4 lg:pr-4"
      }`}
    >
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 text-sm text-theme-tertiary mb-2">
          <Link href="/admin" className="hover:text-theme-secondary">
            Dashboard
          </Link>
          <span>/</span>
          <Link
            href="/admin/announcements"
            className="hover:text-theme-secondary"
          >
            Announcements
          </Link>
          <span>/</span>
          <span className="text-theme-primary">Create</span>
        </div>
        <h1 className="text-2xl font-bold text-theme-primary">
          Create New Announcement
        </h1>
        <p className="text-theme-secondary">
          Create and publish announcements for students and faculty
        </p>
      </div>

      <form onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <Card padding="none">
              <CardHeader>
                <h2 className="text-lg font-semibold text-theme-primary">
                  Basic Information
                </h2>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-theme-primary mb-2">
                      Title *
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-theme-primary rounded-lg bg-theme-card text-theme-primary placeholder-theme-tertiary focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter announcement title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-theme-primary mb-2">
                      Short Description *
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      required
                      rows={3}
                      className="w-full px-3 py-2 border border-theme-primary rounded-lg bg-theme-card text-theme-primary placeholder-theme-tertiary focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Brief description that will appear in the announcement list"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-theme-primary mb-2">
                      Full Content *
                    </label>
                    <textarea
                      name="content"
                      value={formData.content}
                      onChange={handleInputChange}
                      required
                      rows={12}
                      className="w-full px-3 py-2 border border-theme-primary rounded-lg bg-theme-card text-theme-primary placeholder-theme-tertiary focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Full announcement content (supports HTML)"
                    />
                    <p className="text-xs text-theme-tertiary mt-1">
                      You can use HTML tags for formatting
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Attachments */}
            <Card padding="none">
              <CardHeader>
                <h2 className="text-lg font-semibold text-theme-primary">
                  Attachments
                </h2>
              </CardHeader>
              <CardContent>
                <div>
                  <label className="block text-sm font-medium text-theme-primary mb-2">
                    Upload Files
                  </label>
                  <input
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    className="w-full px-3 py-2 border border-theme-primary rounded-lg bg-theme-card text-theme-primary focus:outline-none focus:ring-2 focus:ring-blue-500"
                    accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
                  />
                  <p className="text-xs text-theme-tertiary mt-1">
                    Supported formats: PDF, DOC, DOCX, TXT, JPG, PNG (Max 10MB
                    each)
                  </p>

                  {formData.attachments.length > 0 && (
                    <div className="mt-3">
                      <h4 className="text-sm font-medium text-theme-primary mb-2">
                        Selected Files:
                      </h4>
                      <ul className="space-y-1">
                        {formData.attachments.map((file, index) => (
                          <li
                            key={index}
                            className="flex items-center justify-between text-sm text-theme-secondary bg-theme-secondary rounded px-2 py-1"
                          >
                            <span>{file.name}</span>
                            <span className="text-xs text-theme-tertiary">
                              {(file.size / 1024 / 1024).toFixed(2)} MB
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Settings */}
            <Card padding="none">
              <CardHeader>
                <h2 className="text-lg font-semibold text-theme-primary">
                  Settings
                </h2>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-theme-primary mb-2">
                      Course *
                    </label>
                    <select
                      name="course"
                      value={formData.course}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-theme-primary rounded-lg bg-theme-card text-theme-primary focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select a course</option>
                      <option value="General">General</option>
                      <option value="CS101">
                        CS101 - Introduction to Programming
                      </option>
                      <option value="MATH201">MATH201 - Calculus II</option>
                      <option value="ENG102">ENG102 - Academic Writing</option>
                      <option value="PHYS101">PHYS101 - General Physics</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-theme-primary mb-2">
                      Priority
                    </label>
                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-theme-primary rounded-lg bg-theme-card text-theme-primary focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="low">Low Priority</option>
                      <option value="medium">Medium Priority</option>
                      <option value="high">High Priority</option>
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card padding="none">
              <CardHeader>
                <h2 className="text-lg font-semibold text-theme-primary">
                  Actions
                </h2>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={(e) => handleSubmit(e, "draft")}
                    disabled={isSubmitting}
                    className="w-full px-4 py-2 bg-gray-600 hover:bg-gray-700 disabled:bg-gray-400 text-white font-medium rounded-lg transition-colors"
                  >
                    {isSubmitting ? "Saving..." : "Save as Draft"}
                  </button>

                  <button
                    type="button"
                    onClick={(e) => handleSubmit(e, "published")}
                    disabled={
                      isSubmitting ||
                      !formData.title ||
                      !formData.description ||
                      !formData.content ||
                      !formData.course
                    }
                    className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg transition-colors"
                  >
                    {isSubmitting ? "Publishing..." : "Publish Now"}
                  </button>

                  <Link
                    href="/admin/announcements"
                    className="block w-full px-4 py-2 bg-theme-secondary hover:bg-theme-tertiary text-theme-primary font-medium rounded-lg transition-colors text-center"
                  >
                    Cancel
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Preview */}
            <Card padding="none">
              <CardHeader>
                <h2 className="text-lg font-semibold text-theme-primary">
                  Preview
                </h2>
              </CardHeader>
              <CardContent>
                <div className="text-sm">
                  <div className="mb-2">
                    <strong className="text-theme-primary">Title:</strong>
                    <p className="text-theme-secondary">
                      {formData.title || "No title entered"}
                    </p>
                  </div>
                  <div className="mb-2">
                    <strong className="text-theme-primary">Course:</strong>
                    <p className="text-theme-secondary">
                      {formData.course || "No course selected"}
                    </p>
                  </div>
                  <div className="mb-2">
                    <strong className="text-theme-primary">Priority:</strong>
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        formData.priority === "high"
                          ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                          : formData.priority === "medium"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                          : "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                      }`}
                    >
                      {formData.priority.charAt(0).toUpperCase() +
                        formData.priority.slice(1)}
                    </span>
                  </div>
                  <div>
                    <strong className="text-theme-primary">Description:</strong>
                    <p className="text-theme-secondary text-xs">
                      {formData.description || "No description entered"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function CreateAnnouncement() {
  return (
    <Layout userName="Admin" userId="admin" role="admin" showWelcome={false}>
      <CreateAnnouncementContent />
    </Layout>
  );
}
