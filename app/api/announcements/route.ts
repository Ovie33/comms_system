import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// GET /api/announcements - Fetch announcements with filtering and pagination
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const course = searchParams.get("course");
    const priority = searchParams.get("priority");
    const status = searchParams.get("status") || "published";
    const search = searchParams.get("search");

    const supabase = await createSupabaseServerClient();

    // Get user info from headers (set by middleware)
    const userId = request.headers.get("x-user-id");
    const userRole = request.headers.get("x-user-role");

    if (!userId || !userRole) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    // Build query
    let query = supabase
      .from("announcements")
      .select(
        `
        *,
        profiles!announcements_author_id_fkey (
          name,
          email
        )
      `
      )
      .eq("status", status)
      .order("created_at", { ascending: false });

    // Apply filters
    if (course && course !== "all") {
      query = query.eq("course", course);
    }

    if (priority && priority !== "all") {
      query = query.eq("priority", priority);
    }

    if (search) {
      query = query.or(
        `title.ilike.%${search}%,description.ilike.%${search}%,content.ilike.%${search}%`
      );
    }

    // For students, only show published announcements
    if (userRole === "student") {
      query = query.in("course", ["General"]);
    }

    // Apply pagination
    const from = (page - 1) * limit;
    const to = from + limit - 1;
    query = query.range(from, to);

    const { data: announcements, error, count } = await query;

    if (error) {
      console.error("Error fetching announcements:", error);
      return NextResponse.json(
        { error: "Failed to fetch announcements" },
        { status: 500 }
      );
    }

    // Get total count for pagination
    const { count: totalCount } = await supabase
      .from("announcements")
      .select("*", { count: "exact", head: true })
      .eq("status", status);

    return NextResponse.json({
      announcements: announcements || [],
      pagination: {
        page,
        limit,
        total: totalCount || 0,
        totalPages: Math.ceil((totalCount || 0) / limit),
        hasNext: page * limit < (totalCount || 0),
        hasPrev: page > 1,
      },
    });
  } catch (error) {
    console.error("Error in GET /api/announcements:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
