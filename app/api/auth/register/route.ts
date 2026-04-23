import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password, firstName, lastName, role, studentId } = body;

    if (!email || !password || !firstName || !lastName || !role) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const supabase = await createSupabaseServerClient();

    const { data: signUpData, error: signUpError } = await supabase.auth.signUp(
      {
        email,
        password,
        options: {
          data: {
            first_name: firstName,
            last_name: lastName,
            role,
            student_id: role === "student" ? studentId ?? null : null,
          },
          emailRedirectTo: `${
            process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
          }/auth/login`,
        },
      }
    );

    if (signUpError) {
      return NextResponse.json({ error: signUpError.message }, { status: 400 });
    }

    // Also insert a profile row into your public users table
    try {
      const { createSupabaseAdminClient } = await import(
        "@/lib/supabase/admin"
      );
      const admin = createSupabaseAdminClient();

      // Adjust table/column names to your schema (example: public.users)
      const { error: profileError } = await admin.from("users").insert({
        id: signUpData.user?.id,
        email,
        name: `${firstName} ${lastName}`,
        role,
      });

      if (profileError) {
        // Not fatal for auth sign-up; return 201 with a warning
        return NextResponse.json(
          {
            user: signUpData.user,
            warning: "User created, but profile insert failed",
          },
          { status: 201 }
        );
      }
    } catch {
      // No admin client configured; proceed anyway
    }

    return NextResponse.json({ user: signUpData.user }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Registration failed";
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
