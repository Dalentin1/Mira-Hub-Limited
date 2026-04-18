import { db } from "@/lib/prisma";

export type PropertyType = "real-estate" | "airbnb";

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  features: string[];
  images: string[];
  videos: string[];
  documents: string[];
  type: string;
  status: string;
  property_type?: string | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  area?: string | null;
  guests?: number | null;
  amenities?: string[];
  created_at?: Date;
  updated_at?: Date;
}

export async function getAllProperties() {
  try {
    const result = await db.query(
      "SELECT * FROM property ORDER BY created_at DESC",
    );
    return result.rows as Property[];
  } catch (error) {
    console.error("Failed to fetch properties:", error);
    return [];
  }
}

export async function getPropertyById(id: string) {
  try {
    const result = await db.query("SELECT * FROM property WHERE id = $1", [id]);
    return result.rows[0] as Property | null;
  } catch (error) {
    console.error("Failed to fetch property:", error);
    return null;
  }
}

export async function getPropertiesByType(type: PropertyType) {
  try {
    const result = await db.query(
      "SELECT * FROM property WHERE type = $1 ORDER BY created_at DESC",
      [type]
    );
    return result.rows as Property[];
  } catch (error) {
    console.error(`Failed to fetch properties of type ${type}:`, error);
    return [];
  }
}

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}
