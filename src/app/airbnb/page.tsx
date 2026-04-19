import { db } from "@/lib/prisma";
import AirbnbFiltered from "@/components/AirbnbFiltered";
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

export default async function AirbnbPage() {
  let transformedProperties: ComponentProps<
    typeof AirbnbFiltered
  >["initialProperties"] = [];

  try {
    const result = await db.query(
      "SELECT * FROM property WHERE type = $1 AND status = $2 ORDER BY created_at DESC",
      ["airbnb", "available"],
    );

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
        propertyType: row.property_type,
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
    console.error("Database connection failed on AirbnbPage:", error);
  }

  return <AirbnbFiltered initialProperties={transformedProperties} />;
}
