"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Trash2, Edit, Eye, Plus, Loader2, Search, X } from "lucide-react";
import toast from "react-hot-toast";

interface Property {
  id: string;
  title: string;
  type: string;
  price: number;
  location: string;
  status: string;
  images: string[];
  createdAt: string;
}

export default function PropertiesListPage() {
  const router = useRouter();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(
    null,
  );

  useEffect(() => {
    fetchProperties();
  }, []);

  async function fetchProperties() {
    try {
      setLoading(true);
      const res = await fetch("/api/properties", { cache: "no-store" });
      const data = await res.json();
      setProperties(data);
    } catch (error) {
      console.error("Failed to fetch properties:", error);
      toast.error("Failed to load properties");
    } finally {
      setLoading(false);
    }
  }

  async function deleteProperty(id: string) {
    try {
      setDeleting(id);
      const res = await fetch(`/api/properties/${id}`, { method: "DELETE" });
      if (res.ok) {
        setProperties((current) => current.filter((p) => p.id !== id));
        router.refresh();
        toast.success("Property deleted successfully!");
      } else {
        toast.error("Failed to delete property");
      }
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Error deleting property");
    } finally {
      setDeleting(null);
      setShowDeleteConfirm(null);
    }
  }

  const filteredProperties = properties.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">
              Properties
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Manage all your listings in one place
            </p>
          </div>
          <Link
            href="/admin/add"
            className="bg-[var(--brand-blue)] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-600 transition"
          >
            <Plus className="w-5 h-5" />
            Add Property
          </Link>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400 dark:text-gray-500" />
            <input
              type="text"
              placeholder="Search by title or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-800">
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Total Properties
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {properties.length}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-800">
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Available
            </p>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
              {properties.filter((p) => p.status === "available").length}
            </p>
          </div>
          <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-800">
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Recently Added
            </p>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {
                properties.filter((p) => {
                  try {
                    const date = new Date(p.createdAt);
                    if (isNaN(date.getTime())) return false;
                    const sevenDaysAgo = new Date(
                      Date.now() - 7 * 24 * 60 * 60 * 1000,
                    );
                    return date >= sevenDaysAgo;
                  } catch {
                    return false;
                  }
                }).length
              }
            </p>
          </div>
        </div>

        {/* Properties Table */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-[var(--brand-blue)]" />
          </div>
        ) : filteredProperties.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl p-12 text-center border border-gray-100 dark:border-gray-800">
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              {searchQuery ? "No properties found" : "No properties yet"}
            </p>
            {!searchQuery && (
              <Link
                href="/admin/add"
                className="text-[var(--brand-blue)] font-bold mt-2 inline-block"
              >
                Create your first listing &rarr;
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-xl shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-800">
            <table className="w-full">
              <thead className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
                <tr>
                  <th className="text-left px-6 py-4 font-bold text-gray-900 dark:text-gray-300">
                    Title
                  </th>
                  <th className="text-left px-6 py-4 font-bold text-gray-900 dark:text-gray-300">
                    Type
                  </th>
                  <th className="text-left px-6 py-4 font-bold text-gray-900 dark:text-gray-300">
                    Location
                  </th>
                  <th className="text-left px-6 py-4 font-bold text-gray-900 dark:text-gray-300">
                    Price
                  </th>
                  <th className="text-left px-6 py-4 font-bold text-gray-900 dark:text-gray-300">
                    Status
                  </th>
                  <th className="text-center px-6 py-4 font-bold text-gray-900 dark:text-gray-300">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredProperties.map((property) => (
                  <tr
                    key={property.id}
                    className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {property.images.length > 0 && (
                          <Image
                            src={property.images[0]}
                            alt={property.title}
                            width={48}
                            height={48}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                        )}
                        <div>
                          <p className="font-bold text-gray-900 dark:text-gray-100">
                            {property.title.substring(0, 30)}
                            {property.title.length > 30 ? "..." : ""}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-sm font-bold bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                        {property.type === "real-estate"
                          ? "Real Estate"
                          : "Airbnb"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                      {property.location}
                    </td>
                    <td className="px-6 py-4 font-bold text-gray-900 dark:text-gray-100">
                      {property.price.toLocaleString("en-NG", {
                        style: "currency",
                        currency: "NGN",
                        maximumFractionDigits: 0,
                      })}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-bold ${
                          property.status === "available"
                            ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                            : property.status === "sold"
                              ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                              : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                        }`}
                      >
                        {property.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        <Link
                          href={`/admin/edit/${property.id}`}
                          className="p-2 hover:bg-blue-100 text-blue-600 rounded-lg transition"
                          title="Edit"
                        >
                          <Edit className="w-5 h-5" />
                        </Link>
                        <Link
                          href={`/property/${property.id}`}
                          className="p-2 hover:bg-green-100 text-green-600 rounded-lg transition"
                          title="View"
                        >
                          <Eye className="w-5 h-5" />
                        </Link>
                        <button
                          onClick={() => setShowDeleteConfirm(property.id)}
                          disabled={deleting === property.id}
                          className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition disabled:opacity-50"
                          title="Delete"
                        >
                          {deleting === property.id ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                          ) : (
                            <Trash2 className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg dark:shadow-none border border-gray-100 dark:border-gray-800 p-6 max-w-sm w-full mx-4 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  Delete Property?
                </h2>
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Are you sure you want to delete this property? This action
                cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-bold hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={() => deleteProperty(showDeleteConfirm)}
                  className="flex-1 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold transition"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
