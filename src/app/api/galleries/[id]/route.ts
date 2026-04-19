import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    await db.query("DELETE FROM interior_gallery WHERE id = $1", [id]);

    revalidatePath("/admin");
    revalidatePath("/admin/list");
    revalidatePath("/interior");

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Failed to delete gallery:", error);
    return NextResponse.json(
      { error: "Failed to delete gallery" },
      { status: 500 },
    );
  }
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const result = await db.query(
      "SELECT * FROM interior_gallery WHERE id = $1",
      [id],
    );

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Gallery not found" }, { status: 404 });
    }

    return NextResponse.json(result.rows[0], {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Failed to fetch gallery:", error);
    return NextResponse.json(
      { error: "Failed to fetch gallery" },
      { status: 500 },
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const updateData = await request.json();

    const query = `
      UPDATE interior_gallery SET
        title = $1,
        description = $2,
        images = $3,
        image_count = $4,
        featured_image = $5,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $6
      RETURNING *
    `;

    const values = [
      updateData.title,
      updateData.description,
      updateData.images || [],
      updateData.image_count || updateData.images?.length || 0,
      updateData.featured_image,
      id,
    ];

    const result = await db.query(query, values);

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Gallery not found" }, { status: 404 });
    }

    revalidatePath("/admin");
    revalidatePath("/admin/list");
    revalidatePath("/interior");

    return NextResponse.json(
      { success: true, gallery: result.rows[0] },
      { status: 200 },
    );
  } catch (error) {
    console.error("Failed to update gallery:", error);
    return NextResponse.json(
      { error: "Failed to update gallery" },
      { status: 500 },
    );
  }
}
