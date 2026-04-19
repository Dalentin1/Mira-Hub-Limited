import { db } from "@/lib/prisma";
import { formatNaira } from "@/lib/formatters";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  CheckCircle2,
  ChevronLeft,
  CalendarHeart,
  Phone,
} from "lucide-react";
import PropertyGalleryClient from "@/components/property/PropertyGalleryClient";
import { normalizeImageList } from "@/lib/gallery";

export const dynamic = "force-dynamic";

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  let property = null;

  try {
    const result = await db.query("SELECT * FROM property WHERE id = $1", [
      resolvedParams.id,
    ]);
    property = result.rows[0];
  } catch (error) {
    console.error(`Failed to load property ${resolvedParams.id}:`, error);
  }

  if (!property) {
    notFound();
  }

  const isAirbnb = property.type === "airbnb";
  const propertyImages = normalizeImageList(property.images ?? []);

  return (
    <div className="flex flex-col w-full min-h-screen pb-24">
      {/* Back Navigation & Hero Image */}
      <section className="relative h-[60vh] md:h-[70vh] w-full">
        {propertyImages.length > 0 && (
          <Image
            src={propertyImages[0]}
            alt={property.title || "Property image"}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-gray-900 via-transparent to-transparent"></div>

        <div className="absolute top-24 left-4 md:left-8 z-10">
          <Link
            href={isAirbnb ? "/airbnb" : "/real-estate"}
            className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md text-gray-900 dark:text-gray-100 px-4 py-2 rounded-full font-bold flex items-center gap-2 hover:bg-white dark:hover:bg-gray-900 transition-colors shadow-lg"
          >
            <ChevronLeft className="w-5 h-5" /> Back to{" "}
            {isAirbnb ? "Short-lets" : "Listings"}
          </Link>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 text-white">
          <div className="container mx-auto">
            <div className="inline-block bg-[var(--brand-blue)] px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-4">
              {isAirbnb
                ? "Premium Short-Let"
                : property.property_type?.replace("-", " ")}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-md">
              {property.title}
            </h1>
            <div className="flex items-center gap-2 text-gray-200 dark:text-gray-300 text-lg md:text-xl font-medium drop-shadow-md">
              <MapPin className="w-6 h-6 text-[var(--brand-blue)]" /> {property.location}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="container mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column (Details) */}
          <div className="lg:col-span-2 space-y-12">
            {/* Quick Stats */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-wrap gap-8 justify-between items-center text-gray-600 dark:text-gray-300 font-medium">
              {property.bedrooms && (
                <div className="flex flex-col items-center gap-2">
                  <BedDouble className="w-8 h-8 text-[var(--brand-blue)]" />
                  <span>{property.bedrooms} Bedrooms</span>
                </div>
              )}
              {property.bathrooms && (
                <div className="flex flex-col items-center gap-2">
                  <Bath className="w-8 h-8 text-[var(--brand-blue)]" />
                  <span>{property.bathrooms} Bathrooms</span>
                </div>
              )}
              {property.area && (
                <div className="flex flex-col items-center gap-2">
                  <Maximize className="w-8 h-8 text-[var(--brand-blue)]" />
                  <span>{property.area} Area</span>
                </div>
              )}
              {property.guests && (
                <div className="flex flex-col items-center gap-2">
                  <CalendarHeart className="w-8 h-8 text-[var(--brand-blue)]" />
                  <span>Up to {property.guests} Guests</span>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Property Overview
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
            </div>

            {/* Features/Amenities */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                {isAirbnb ? "Amenities" : "Key Features"}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(isAirbnb ? property.amenities : property.features)?.map(
                  (feature: string, idx: number) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-medium bg-gray-50 dark:bg-gray-900/50 px-4 py-3 rounded-xl border border-gray-100 dark:border-gray-800"
                    >
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                      {feature}
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Image Gallery */}
            {propertyImages.length > 1 && (
              <PropertyGalleryClient 
                images={propertyImages} 
                title={property.title} 
              />
            )}

            {/* Video Gallery */}
            {property.videos && property.videos.length > 0 && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Video Tours
                </h2>
                <div className="space-y-4">
                  {property.videos.map((vid: string, idx: number) => (
                    <div
                      key={idx}
                      className="w-full aspect-video rounded-3xl overflow-hidden shadow-sm border dark:border-gray-800"
                    >
                      <video
                        src={vid}
                        controls
                        className="w-full h-full object-cover bg-black"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Documents & Floor Plans */}
            {property.documents && property.documents.length > 0 && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                  Property Documents
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {property.documents.map((doc: string, idx: number) => (
                    <a
                      key={idx}
                      href={doc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl hover:bg-[var(--brand-blue)] hover:text-white transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[var(--brand-blue)] group-hover:bg-white text-white group-hover:text-[var(--brand-blue)] rounded-xl flex items-center justify-center font-bold transition-colors">
                          PDF
                        </div>
                        <span className="font-bold text-gray-900 dark:text-gray-100 group-hover:text-white transition-colors">
                          Document {idx + 1}
                        </span>
                      </div>
                      <svg
                        className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column (Pricing & Contact) */}
          <div className="space-y-8">
            <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 sticky top-32">
              <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-2">
                {isAirbnb ? "Nightly Rate" : "Asking Price"}
              </p>
              <div className="flex items-baseline gap-2 mb-8">
                <p className="text-4xl font-black text-[var(--brand-blue)]">
                  {formatNaira(property.price)}
                </p>
                {isAirbnb && (
                  <span className="text-gray-500 dark:text-gray-400 font-medium text-lg">
                    / night
                  </span>
                )}
              </div>

              <Link
                href="/contact"
                className="w-full bg-[var(--brand-blue)] text-white font-bold text-lg px-8 py-5 rounded-2xl hover:bg-[var(--brand-accent)] transition-all shadow-lg shadow-blue-500/30 transform hover:-translate-y-1 flex items-center justify-center gap-2 mb-4"
              >
                <Phone className="w-5 h-5" />
                {isAirbnb ? "Check Availability" : "Inquire Now"}
              </Link>

              <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                Provide the ID{" "}
                <strong className="text-gray-900 dark:text-gray-100">
                  [{property.id}]
                </strong>{" "}
                when contacting us.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
