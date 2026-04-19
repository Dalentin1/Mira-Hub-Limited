import { db } from "@/lib/prisma";
import RealEstateFiltered from "@/components/RealEstateFiltered";
import type { ComponentProps } from "react";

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

export default async function RealEstatePage() {
  let transformedProperties: ComponentProps<
    typeof RealEstateFiltered
  >["initialProperties"] = [];
  
  try {
    const result = await db.query(
      "SELECT * FROM property WHERE type = $1 AND status = $2 ORDER BY created_at DESC",
      ["real-estate", "available"],
    );

    // Transform snake_case to camelCase
    transformedProperties = result.rows.map((rawRow) => {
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
        propertyType: row.property_type ?? undefined,
        area: row.area ?? undefined,
        bedrooms: row.bedrooms ?? undefined,
        bathrooms: row.bathrooms ?? undefined,
        guests: row.guests ?? undefined,
        amenities: row.amenities,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      };
    });
  } catch (error) {
    console.error("Database connection failed on RealEstatePage:", error);
    // It will fallback gracefully to the empty 'transformedProperties' array
  }

  return <RealEstateFiltered initialProperties={transformedProperties} />;
}
