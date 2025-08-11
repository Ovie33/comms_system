"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AssignmentsRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/student/coming-soon?feature=Assignments");
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-2 text-theme-secondary">Redirecting...</p>
      </div>
    </div>
  );
}
