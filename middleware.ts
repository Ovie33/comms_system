import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";


// Define protected routes
const protectedRoutes = [
  "/admin",
  "/student",
  "/api/announcements",
  "/api/admin",
  "/api/student",
];

// Define admin-only routes
const adminOnlyRoutes = [
  "/admin",
  "/api/admin",
  "/api/announcements/create",
  "/api/announcements/update",
  "/api/announcements/delete",
];

// Define student-only routes
const studentOnlyRoutes = ["/student", "/api/student"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if the route is protected
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (!isProtectedRoute) {
    return NextResponse.next();
  }

  try {
    // Create Supabase client
    const supabase = await createSupabaseServerClient();

    // Get the current user
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();
    console.log("User:", user);
    console.log("Error:", error);

    if (error || !user) {
      // Redirect to login if no session
      console.log("No user found. Redirecting to login.");
      const loginUrl = new URL("/auth/login", request.url);
      loginUrl.searchParams.set("redirectTo", pathname);
      return NextResponse.redirect(loginUrl);
    }

    // // Get user profile to check role
    // const { createSupabaseAdminClient } = await import("@/lib/supabase/admin");
    // const admin = createSupabaseAdminClient();
    // const { data: profile, error: profileError } = await admin
    //   .from("users")
    //   .select("role")
    //   .eq("id", user.id)
    //   .single();

    // if (profileError || !profile) {
    //   // If no profile found, redirect to login
    //   const loginUrl = new URL("/auth/login", request.url);
    //   return NextResponse.redirect(loginUrl);
    // }

    const userRole = user.user_metadata.role;
    console.log("User role:", userRole);

    // Check admin-only routes
    if (adminOnlyRoutes.some((route) => pathname.startsWith(route))) {
      if (userRole !== "admin") {
        // Redirect non-admin users to their dashboard
        const dashboardUrl =
          userRole === "student" ? "/student" : "/auth/login";
        return NextResponse.redirect(new URL(dashboardUrl, request.url));
      }
    }

    // Check student-only routes
    if (studentOnlyRoutes.some((route) => pathname.startsWith(route))) {
      if (userRole !== "student") {
        // Redirect non-student users to their dashboard
        const dashboardUrl = userRole === "admin" ? "/admin" : "/auth/login";
        return NextResponse.redirect(new URL(dashboardUrl, request.url));
      }
    }

    // Add user info to headers for API routes
    const response = NextResponse.next();
    response.headers.set("x-user-id", user.id);
    response.headers.set("x-user-role", userRole);
    response.headers.set("x-user-email", user.email || "");

    return response;
  } catch (error) {
    console.error("Middleware error:", error);
    // Redirect to login on any error
    const loginUrl = new URL("/auth/login", request.url);
    return NextResponse.redirect(loginUrl);
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico|public|api/auth).*)",
  ],
};
