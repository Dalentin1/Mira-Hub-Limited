"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { formatNaira } from "@/lib/formatters";
import { MapPin, Users, BedDouble, Bath, Search, Sliders } from "lucide-react";

interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  amenities: string[];
  images: string[];
  type: string;
  guests?: number;
  bedrooms?: number;
  bathrooms?: number;
}

export default function AirbnbFiltered({
  initialProperties,
}: {
  initialProperties: Property[];
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 100000000,
    guests: 0,
    bedrooms: "all",
    bathrooms: "all",
  });

  const filteredProperties = useMemo(() => {
    return initialProperties.filter((property) => {
      const matchesSearch =
        property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        property.location.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesPrice =
        property.price >= filters.minPrice &&
        property.price <= filters.maxPrice;

      // If guests filter is 0 (Any), pass; otherwise check if property.guests exists and is >= filter
      const matchesGuests =
        filters.guests === 0 ||
        (property.guests !== null &&
          property.guests !== undefined &&
          property.guests >= filters.guests);

      // If bedrooms filter is "all", pass; otherwise check if property matches
      const matchesBedrooms =
        filters.bedrooms === "all" ||
        (property.bedrooms !== null &&
          property.bedrooms !== undefined &&
          property.bedrooms === parseInt(filters.bedrooms));

      // If bathrooms filter is "all", pass; otherwise check if property matches
      const matchesBathrooms =
        filters.bathrooms === "all" ||
        (property.bathrooms !== null &&
          property.bathrooms !== undefined &&
          property.bathrooms === parseInt(filters.bathrooms));

      return (
        matchesSearch &&
        matchesPrice &&
        matchesGuests &&
        matchesBedrooms &&
        matchesBathrooms
      );
    });
  }, [initialProperties, searchQuery, filters]);

  return (
    <div className="flex flex-col w-full min-h-screen pt-20 transition-colors duration-300">
      <section className="bg-[var(--brand-blue)] text-white py-24 mb-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Premium Airbnb Services
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Luxury short-let apartments providing the ultimate
            home-away-from-home experience.
          </p>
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
              className="flex items-center gap-2 px-6 py-3 bg-[var(--brand-blue)] text-white rounded-xl font-bold hover:bg-orange-700 transition-colors"
            >
              <Sliders className="w-5 h-5" />
              Filters
            </button>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-6 grid grid-cols-1 md:grid-cols-5 gap-4">
              {/* Min Price */}
              <div>
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 block mb-2">
                  Min Price/Night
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
                  Max Price/Night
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

              {/* Guests */}
              <div>
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 block mb-2">
                  Min Guests
                </label>
                <select
                  value={filters.guests}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      guests: Number(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
                >
                  <option value="0">Any</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="4">4+</option>
                  <option value="6">6+</option>
                  <option value="8">8+</option>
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
                </select>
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
                  <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-4 py-1.5 rounded-full text-sm font-bold shadow-md tracking-wider flex items-center gap-1">
                    ★ Top Rated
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
                  <div className="flex items-baseline gap-1 mb-6">
                    <p className="text-3xl font-black text-[var(--brand-blue)]">
                      {formatNaira(property.price)}
                    </p>
                    <span className="text-gray-500 dark:text-gray-400 font-medium">
                      / night
                    </span>
                  </div>

                  {/* Property Specs */}
                  <div className="flex items-center justify-between py-4 border-t border-b border-gray-100 dark:border-gray-800 mb-6 text-gray-600 dark:text-gray-400 font-medium">
                    <div className="flex items-center gap-2" title="Max Guests">
                      <Users className="w-5 h-5 text-gray-400" />{" "}
                      {property.guests} Guests
                    </div>
                    <div className="flex items-center gap-2" title="Bedrooms">
                      <BedDouble className="w-5 h-5 text-gray-400" />{" "}
                      {property.bedrooms} Beds
                    </div>
                    <div className="flex items-center gap-2" title="Bathrooms">
                      <Bath className="w-5 h-5 text-gray-400" />{" "}
                      {property.bathrooms} Baths
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 line-clamp-2 mb-8 grow">
                    {property.description}
                  </p>

                  <Link
                    href={`/property/${property.id}`}
                    className="block w-full text-center bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-[var(--brand-blue)] transition-colors"
                  >
                    View Availability & Details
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
