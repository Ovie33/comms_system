import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { faker } from "@faker-js/faker";

export async function GET(request: NextRequest) {
  try {
    const supabase = createSupabaseAdminClient();
    const announcements = [];

    for (let i = 0; i < 20; i++) {
      announcements.push({
        title: faker.lorem.sentence(),
        date: faker.date.past(),
        description: faker.lorem.paragraph(),
        course: faker.helpers.arrayElement([
          "General",
          "CSC101",
          "MTH101",
          "PHY101",
        ]),
        priority: faker.helpers.arrayElement(["high", "medium", "low"]),
        author: faker.person.fullName(),
        status: "published",
      });
    }

    const { data, error } = await supabase
      .from("announcements")
      .insert(announcements);

    if (error) {
      console.error("Error seeding announcements:", error);
      return NextResponse.json(
        { error: "Failed to seed announcements" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: "Successfully seeded 20 announcements.",
      data,
    });
  } catch (error) {
    console.error("Error in GET /api/seed-announcements:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
