import { db } from "@/lib/prisma";
import AirbnbFiltered from "@/components/AirbnbFiltered";

export default async function AirbnbPage() {
  const result = await db.query(
    "SELECT * FROM property WHERE type = $1 AND status = $2 ORDER BY created_at DESC",
    ["airbnb", "available"],
  );

  // Transform snake_case to camelCase
  const transformedProperties = result.rows.map((row: any) => ({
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

  return <AirbnbFiltered initialProperties={transformedProperties} />;
}
