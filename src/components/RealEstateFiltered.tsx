"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { formatNaira } from "@/lib/formatters";
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Search,
  Sliders,
} from "lucide-react";

interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  features: string[];
  images: string[];
  type: string;
  propertyType?: string;
  bedrooms?: number;
  bathrooms?: number;
  area?: string;
}

export default function RealEstateFiltered({
  initialProperties,
}: {
  initialProperties: Property[];
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    propertyType: "all",
    minPrice: 0,
    maxPrice: 100000000,
    bedrooms: "all",
    bathrooms: "all",
  });

  const filteredProperties = useMemo(() => {
    return initialProperties.filter((property) => {
      const matchesSearch =
        property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.location.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesPropertyType =
        filters.propertyType === "all" ||
        property.propertyType === filters.propertyType;

      const matchesPrice =
        property.price >= filters.minPrice &&
        property.price <= filters.maxPrice;

      const matchesBedrooms =
        filters.bedrooms === "all" ||
        (property.bedrooms !== null &&
          property.bedrooms !== undefined &&
          property.bedrooms === parseInt(filters.bedrooms));

      const matchesBathrooms =
        filters.bathrooms === "all" ||
        (property.bathrooms !== null &&
          property.bathrooms !== undefined &&
          property.bathrooms === parseInt(filters.bathrooms));

      return (
        matchesSearch &&
        matchesPropertyType &&
        matchesPrice &&
        matchesBedrooms &&
        matchesBathrooms
      );
    });
  }, [initialProperties, searchQuery, filters]);

  return (
    <div className="flex flex-col w-full min-h-screen transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] w-full mb-16">
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80"
          alt="Premium Real Estate"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-gray-900/90 to-gray-900/40"></div>

        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl text-white">
              <div className="inline-block bg-[var(--brand-blue)] px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6 animate-fade-in-up">
                Premium Properties
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-md animate-fade-in-up delay-100">
                Discover Your Dream Home.
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-8 animate-fade-in-up delay-200">
                Find your ultimate luxury house or prime land in Nigeria&apos;s most sought-after locations with Mira Hub.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 pb-24">
        {/* Search and Filter Bar */}
        <div className="mb-12 space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by title or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-6 py-3 bg-[var(--brand-blue)] text-white rounded-xl font-bold hover:bg-blue-600 transition-colors"
            >
              <Sliders className="w-5 h-5" />
              Filters
            </button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-6 grid grid-cols-1 md:grid-cols-5 gap-4">
              {/* Property Type */}
              <div>
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 block mb-2">
                  Property Type
                </label>
                <select
                  value={filters.propertyType}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      propertyType: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
                >
                  <option value="all">All Types</option>
                  <option value="house">House / Duplex</option>
                  <option value="land">Land</option>
                  <option value="commercial">Commercial</option>
                </select>
              </div>

              {/* Bedrooms */}
              <div>
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 block mb-2">
                  Bedrooms
                </label>
                <select
                  value={filters.bedrooms}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      bedrooms: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
                >
                  <option value="all">All</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                  <option value="5">5+</option>
                </select>
              </div>

              {/* Bathrooms */}
              <div>
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 block mb-2">
                  Bathrooms
                </label>
                <select
                  value={filters.bathrooms}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      bathrooms: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
                >
                  <option value="all">All</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                </select>
              </div>

              {/* Min Price */}
              <div>
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 block mb-2">
                  Min Price
                </label>
                <input
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      minPrice: Number(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
                />
              </div>

              {/* Max Price */}
              <div>
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 block mb-2">
                  Max Price
                </label>
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      maxPrice: Number(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
                />
              </div>
            </div>
          )}

          {/* Results Count */}
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Showing {filteredProperties.length} of {initialProperties.length}{" "}
            properties
          </p>
        </div>

        {/* Properties Grid */}
        {filteredProperties.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              No properties match your search criteria
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => (
              <div
                key={property.id}
                className="bg-white dark:bg-gray-900 rounded-4xl overflow-hidden shadow-xl shadow-gray-200/50 dark:shadow-none group border border-gray-100 dark:border-gray-800 flex flex-col lg:hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={property.images[0]}
                    alt={property.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover w-full h-full lg:group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-gray-900 dark:text-gray-100 px-4 py-1.5 rounded-full text-sm font-bold shadow-md uppercase tracking-wider">
                    {property.propertyType}
                  </div>
                  <div className="absolute top-4 right-4 bg-[var(--brand-blue)] text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-md uppercase tracking-wider">
                    For Sale
                  </div>
                </div>

                <div className="p-8 flex flex-col grow">
                  <div className="flex items-center gap-2 text-gray-500 mb-3 text-sm font-medium">
                    <MapPin className="w-4 h-4 text-[var(--brand-blue)]" />
                    {property.location}
                  </div>

                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2 line-clamp-1">
                    {property.title}
                  </h2>
                  <p className="text-3xl font-black text-[var(--brand-blue)] mb-6">
                    {formatNaira(property.price)}
                  </p>

                  {/* Property Specs */}
                  <div className="flex items-center gap-4 py-4 border-t border-b border-gray-100 dark:border-gray-800 mb-6 text-gray-600 dark:text-gray-400 font-medium">
                    {property.bedrooms && (
                      <div className="flex items-center gap-2" title="Bedrooms">
                        <BedDouble className="w-5 h-5 text-gray-400" />{" "}
                        {property.bedrooms}
                      </div>
                    )}
                    {property.bathrooms && (
                      <div
                        className="flex items-center gap-2"
                        title="Bathrooms"
                      >
                        <Bath className="w-5 h-5 text-gray-400" />{" "}
                        {property.bathrooms}
                      </div>
                    )}
                    {property.area && (
                      <div
                        className="flex items-center gap-2"
                        title="Area size"
                      >
                        <Maximize className="w-5 h-5 text-gray-400" />{" "}
                        {property.area}
                      </div>
                    )}
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 line-clamp-2 mb-8 grow">
                    {property.description}
                  </p>

                  <Link
                    href={`/property/${property.id}`}
                    className="block w-full text-center bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-[var(--brand-blue)] transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
