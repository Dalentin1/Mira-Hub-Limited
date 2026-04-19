import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type PropertyRow = {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  type: string;
  status: string;
  images: string[];
  videos: string[];
  documents: string[];
  features: string[];
  property_type: string | null;
  area: string | null;
  bedrooms: number | null;
  bathrooms: number | null;
  guests: number | null;
  amenities: string[];
  created_at: Date;
  updated_at: Date;
};

export async function GET() {
  try {
    const result = await db.query(
      "SELECT * FROM property ORDER BY created_at DESC",
    );
    // Transform snake_case to camelCase
    const transformedRows = result.rows.map((rawRow) => {
      const row = rawRow as PropertyRow;
      return {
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
    });

    return NextResponse.json(transformedRows, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Failed to read database:", error);
    return NextResponse.json(
      { error: "Failed to read database" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const newPropertyData = await request.json();

    const query = `
            INSERT INTO property (
                title, description, price, location, type, status,
                images, videos, documents, features,
                property_type, area, bedrooms, bathrooms, guests, amenities
            ) VALUES (
                $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16
            ) RETURNING *
        `;

    const values = [
      newPropertyData.title,
      newPropertyData.description,
      newPropertyData.price,
      newPropertyData.location,
      newPropertyData.type,
      newPropertyData.status || "available",
      newPropertyData.images || [],
      newPropertyData.videos || [],
      newPropertyData.documents || [],
      newPropertyData.features || [],
      newPropertyData.propertyType || null,
      newPropertyData.area || null,
      newPropertyData.bedrooms || null,
      newPropertyData.bathrooms || null,
      newPropertyData.guests || null,
      newPropertyData.amenities || [],
    ];

    const result = await db.query(query, values);
    const createdProperty = result.rows[0];

    revalidatePath("/admin");
    revalidatePath("/admin/list");
    revalidatePath("/admin/properties/list");
    revalidatePath("/airbnb");
    revalidatePath("/real-estate");

    // Transform snake_case to camelCase
    const transformedProperty = {
      id: createdProperty.id,
      title: createdProperty.title,
      description: createdProperty.description,
      price: createdProperty.price,
      location: createdProperty.location,
      type: createdProperty.type,
      status: createdProperty.status,
      images: createdProperty.images,
      videos: createdProperty.videos,
      documents: createdProperty.documents,
      features: createdProperty.features,
      propertyType: createdProperty.property_type,
      area: createdProperty.area,
      bedrooms: createdProperty.bedrooms,
      bathrooms: createdProperty.bathrooms,
      guests: createdProperty.guests,
      amenities: createdProperty.amenities,
      createdAt: createdProperty.created_at,
      updatedAt: createdProperty.updated_at,
    };

    return NextResponse.json(
      { success: true, property: transformedProperty },
      { status: 201 },
    );
  } catch (error) {
    console.error("Failed to save property to Neon:", error);
    return NextResponse.json(
      { error: "Failed to save property to database" },
      { status: 500 },
    );
  }
}
