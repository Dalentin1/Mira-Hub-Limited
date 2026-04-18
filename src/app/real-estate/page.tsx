import { db } from "@/lib/prisma";
import Link from "next/link";
import { MapPin, BedDouble, Bath, Maximize } from "lucide-react";
import RealEstateFiltered from "@/components/RealEstateFiltered";

export default async function RealEstatePage() {
  let transformedProperties: any[] = [];
  
  try {
    const result = await db.query(
      "SELECT * FROM property WHERE type = $1 AND status = $2 ORDER BY created_at DESC",
      ["real-estate", "available"],
    );

    // Transform snake_case to camelCase
    transformedProperties = result.rows.map((row: any) => ({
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
    }));
  } catch (error) {
    console.error("Database connection failed on RealEstatePage:", error);
    // It will fallback gracefully to the empty 'transformedProperties' array
  }

  return <RealEstateFiltered initialProperties={transformedProperties} />;
}
