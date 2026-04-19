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

    await db.query("DELETE FROM property WHERE id = $1", [id]);

    revalidatePath("/admin");
    revalidatePath("/admin/list");
    revalidatePath("/admin/properties/list");
    revalidatePath("/airbnb");
    revalidatePath("/real-estate");
    revalidatePath(`/property/${id}`);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Failed to delete property", error);
    return NextResponse.json(
      { error: "Failed to delete property" },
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
    const result = await db.query("SELECT * FROM property WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: "Property not found" },
        { status: 404 },
      );
    }

    // Transform snake_case to camelCase
    const row = result.rows[0];
    const transformedRow = {
      id: row.id,
      title: row.title,
      description: row.description,
      price: row.price,
      location: row.location,
      type: row.type,
      status: row.status,
      images: row.images,
      videos: row.videos,
      documents: row.documents,
      features: row.features,
      propertyType: row.property_type,
      area: row.area,
      bedrooms: row.bedrooms,
      bathrooms: row.bathrooms,
      guests: row.guests,
      amenities: row.amenities,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };

    return NextResponse.json(transformedRow, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Failed to fetch property", error);
    return NextResponse.json(
      { error: "Failed to fetch property" },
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
      UPDATE property SET
        title = $1,
        description = $2,
        price = $3,
        location = $4,
        type = $5,
        status = $6,
        images = $7,
        videos = $8,
        documents = $9,
        features = $10,
        property_type = $11,
        area = $12,
        bedrooms = $13,
        bathrooms = $14,
        guests = $15,
        amenities = $16,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $17
      RETURNING *
    `;

    const values = [
      updateData.title,
      updateData.description,
      updateData.price,
      updateData.location,
      updateData.type,
      updateData.status || "available",
      updateData.images || [],
      updateData.videos || [],
      updateData.documents || [],
      updateData.features || [],
      updateData.propertyType || null,
      updateData.area || null,
      updateData.bedrooms || null,
      updateData.bathrooms || null,
      updateData.guests || null,
      updateData.amenities || [],
      id,
    ];

    const result = await db.query(query, values);

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: "Property not found" },
        { status: 404 },
      );
    }

    // Transform snake_case to camelCase
    const row = result.rows[0];
    const transformedRow = {
      id: row.id,
      title: row.title,
      description: row.description,
      price: row.price,
      location: row.location,
      type: row.type,
      status: row.status,
      images: row.images,
      videos: row.videos,
      documents: row.documents,
      features: row.features,
      propertyType: row.property_type,
      area: row.area,
      bedrooms: row.bedrooms,
      bathrooms: row.bathrooms,
      guests: row.guests,
      amenities: row.amenities,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };

    revalidatePath("/admin");
    revalidatePath("/admin/list");
    revalidatePath("/admin/properties/list");
    revalidatePath("/airbnb");
    revalidatePath("/real-estate");
    revalidatePath(`/property/${id}`);

    return NextResponse.json(
      { success: true, property: transformedRow },
      { status: 200 },
    );
  } catch (error) {
    console.error("Failed to update property", error);
    return NextResponse.json(
      { error: "Failed to update property" },
      { status: 500 },
    );
  }
}
