import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return NextResponse.json({ user });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to get session" },
      { status: 500 }
    );
  }
}
