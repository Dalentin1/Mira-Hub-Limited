"use client";

import { formatNaira } from "@/lib/formatters";
import Link from "next/link";
import Image from "next/image";
import { PlusCircle, Pencil, Trash2, Image as ImageIcon } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface Property {
  id: string;
  title: string;
  location: string;
  type: string;
  price: number;
  images: string[];
}

interface Gallery {
  id: string;
  title: string;
  description: string;
  image_count: number;
  featured_image: string;
}

export default function AdminListingsPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"properties" | "galleries">(
    "properties",
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [propsRes, galleriesRes] = await Promise.all([
          fetch("/api/properties", { cache: "no-store" }),
          fetch("/api/galleries", { cache: "no-store" }),
        ]);

        if (propsRes.ok) {
          const props = await propsRes.json();
          setProperties(props);
        }

        if (galleriesRes.ok) {
          const gals = await galleriesRes.json();
          setGalleries(gals);
        }
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            All Content
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage your properties and interior galleries.
          </p>
        </div>
        <Link
          href="/admin/add"
          className="bg-[var(--brand-blue)] text-white px-5 py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors shadow-md shadow-blue-500/20 flex items-center gap-2"
        >
          <PlusCircle className="w-5 h-5" /> Add New Listing
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-gray-200 dark:border-gray-800">
        <button
          onClick={() => setActiveTab("properties")}
          className={`px-4 py-2 font-bold text-sm uppercase tracking-wider transition-colors ${activeTab === "properties" ? "text-[var(--brand-blue)] border-b-2 border-[var(--brand-blue)]" : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`}
        >
          Properties ({properties.length})
        </button>
        <button
          onClick={() => setActiveTab("galleries")}
          className={`px-4 py-2 font-bold text-sm uppercase tracking-wider transition-colors flex items-center gap-2 ${activeTab === "galleries" ? "text-[var(--brand-blue)] border-b-2 border-[var(--brand-blue)]" : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"}`}
        >
          <ImageIcon className="w-4 h-4" /> Galleries ({galleries.length})
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">Loading content...</p>
        </div>
      ) : activeTab === "properties" ? (
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-200">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 text-sm uppercase tracking-wider border-b border-gray-100 dark:border-gray-800/50">
                  <th className="p-4 font-bold">Image</th>
                  <th className="p-4 font-bold">Details</th>
                  <th className="p-4 font-bold">Type</th>
                  <th className="p-4 font-bold">Price</th>
                  <th className="p-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-gray-700 dark:text-gray-300">
                {properties
                  .slice()
                  .reverse()
                  .map((p) => (
                    <tr
                      key={p.id}
                      className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                    >
                      <td className="p-4 w-24">
                        <div className="w-20 h-20 rounded-xl overflow-hidden shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-700">
                          <Image
                            src={p.images[0]}
                            alt={p.title}
                            width={80}
                            height={80}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </td>
                      <td className="p-4">
                        <p className="font-bold text-gray-900 dark:text-gray-100 line-clamp-1">
                          {p.title}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-mono mt-1">
                          ID: {p.id}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">
                          {p.location}
                        </p>
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${p.type === "airbnb" ? "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400" : "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"}`}
                        >
                          {p.type}
                        </span>
                      </td>
                      <td className="p-4 font-bold text-gray-900 dark:text-gray-100">
                        {formatNaira(p.price)}
                        {p.type === "airbnb" && (
                          <span className="text-xs text-gray-500 dark:text-gray-400 font-normal ml-1">
                            / night
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/edit/${p.id}`}
                            className="p-2 text-gray-400 dark:text-gray-500 hover:text-[var(--brand-blue)] hover:bg-blue-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                            title="Edit Listing"
                          >
                            <Pencil className="w-5 h-5" />
                          </Link>
                          <button
                            onClick={async () => {
                              toast.loading("Deleting listing...", {
                                id: "delete-listing",
                              });
                              try {
                                const res = await fetch(
                                  `/api/properties/${p.id}`,
                                  { method: "DELETE" },
                                );
                                if (res.ok) {
                                  setProperties((current) =>
                                    current.filter((prop) => prop.id !== p.id),
                                  );
                                  toast.success(
                                    "Listing deleted successfully!",
                                    { id: "delete-listing" },
                                  );
                                } else {
                                  toast.error("Failed to delete listing", {
                                    id: "delete-listing",
                                  });
                                }
                              } catch (error) {
                                toast.error("Error deleting listing", {
                                  id: "delete-listing",
                                });
                                console.error(error);
                              }
                            }}
                            className="p-2 text-gray-400 dark:text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-gray-800 rounded-lg transition-colors cursor-pointer"
                            title="Delete Listing"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                {properties.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="p-12 text-center text-gray-500 dark:text-gray-400 text-lg"
                    >
                      No properties found. Click Add New Listing to get
                      started.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-200">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 text-sm uppercase tracking-wider border-b border-gray-100 dark:border-gray-800/50">
                  <th className="p-4 font-bold">Featured Image</th>
                  <th className="p-4 font-bold">Gallery Details</th>
                  <th className="p-4 font-bold">Images</th>
                  <th className="p-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-gray-700 dark:text-gray-300">
                {galleries
                  .slice()
                  .reverse()
                  .map((g) => (
                    <tr
                      key={g.id}
                      className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                    >
                      <td className="p-4 w-24">
                        <div className="w-20 h-20 rounded-xl overflow-hidden shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-700">
                          <Image
                            src={g.featured_image}
                            alt={g.title}
                            width={80}
                            height={80}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </td>
                      <td className="p-4">
                        <p className="font-bold text-gray-900 dark:text-gray-100 line-clamp-1">
                          {g.title}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-mono mt-1">
                          ID: {g.id}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                          {g.description}
                        </p>
                      </td>
                      <td className="p-4">
                        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400">
                          {g.image_count} images
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/gallery/${g.id}`}
                            className="p-2 text-gray-400 dark:text-gray-500 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                            title="Edit Gallery"
                          >
                            <Pencil className="w-5 h-5" />
                          </Link>
                          <button
                            onClick={async () => {
                              toast.loading("Deleting gallery...", {
                                id: "delete-gallery",
                              });
                              try {
                                const res = await fetch(
                                  `/api/galleries/${g.id}`,
                                  { method: "DELETE" },
                                );
                                if (res.ok) {
                                  setGalleries((current) =>
                                    current.filter((gallery) => gallery.id !== g.id),
                                  );
                                  toast.success(
                                    "Gallery deleted successfully!",
                                    { id: "delete-gallery" },
                                  );
                                } else {
                                  toast.error("Failed to delete gallery", {
                                    id: "delete-gallery",
                                  });
                                }
                              } catch (error) {
                                toast.error("Error deleting gallery", {
                                  id: "delete-gallery",
                                });
                                console.error(error);
                              }
                            }}
                            className="p-2 text-gray-400 dark:text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-gray-800 rounded-lg transition-colors cursor-pointer"
                            title="Delete Gallery"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                {galleries.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="p-12 text-center text-gray-500 dark:text-gray-400 text-lg"
                    >
                      No galleries found. Visit the Interior Gallery page to
                      upload one.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
