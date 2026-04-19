import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await db.query(
      "SELECT * FROM interior_gallery ORDER BY created_at DESC",
    );
    return NextResponse.json(result.rows, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Failed to fetch galleries:", error);
    return NextResponse.json(
      { error: "Failed to fetch galleries" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const query = `
      INSERT INTO interior_gallery (title, description, images, image_count, featured_image)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;

    const values = [
      data.title,
      data.description,
      data.images,
      data.image_count,
      data.featured_image,
    ];

    const result = await db.query(query, values);
    const gallery = result.rows[0];

    revalidatePath("/admin");
    revalidatePath("/admin/list");
    revalidatePath("/interior");

    return NextResponse.json({ success: true, gallery }, { status: 201 });
  } catch (error) {
    console.error("Failed to save gallery:", error);
    return NextResponse.json(
      { error: "Failed to save gallery" },
      { status: 500 },
    );
  }
}
