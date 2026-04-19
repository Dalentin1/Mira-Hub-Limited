"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Image from "next/image";
import {
  Save,
  ImagePlus,
  Loader2,
  Video,
  FileText,
  ArrowLeft,
  X,
} from "lucide-react";
import {
  CldUploadWidget,
  CloudinaryUploadWidgetResults,
} from "next-cloudinary";
import toast from "react-hot-toast";

interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  type: "real-estate" | "airbnb";
  status: string;
  images: string[];
  videos: string[];
  documents: string[];
  features: string[];
  propertyType?: string;
  bedrooms?: number;
  bathrooms?: number;
  area?: string;
  guests?: number;
  amenities: string[];
}

export default function EditPropertyPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [images, setImages] = useState<string[]>([]);
  const [videos, setVideos] = useState<string[]>([]);
  const [documents, setDocuments] = useState<string[]>([]);

  useEffect(() => {
    fetchProperty();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function fetchProperty() {
    try {
      const res = await fetch(`/api/properties/${id}`);
      const data = await res.json();
      setProperty(data);
      setImages(data.images || []);
      setVideos(data.videos || []);
      setDocuments(data.documents || []);
    } catch (error) {
      console.error("Failed to fetch property:", error);
      toast.error("Failed to load property");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!property) return;

    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);

    const updatedProperty = {
      title: formData.get("title"),
      description: formData.get("description"),
      price: Number(formData.get("price")),
      location: formData.get("location"),
      type: property.type,
      status: formData.get("status") || "available",
      images: images,
      videos: videos,
      documents: documents,
      features: (formData.get("features") as string)
        .split(",")
        .map((f) => f.trim()),

      ...(property.type === "real-estate"
        ? {
            propertyType: formData.get("propertyType"),
            bedrooms: Number(formData.get("bedrooms")),
            bathrooms: Number(formData.get("bathrooms")),
            area: formData.get("area"),
          }
        : {
            guests: Number(formData.get("guests")),
            bedrooms: Number(formData.get("bedrooms")),
            bathrooms: Number(formData.get("bathrooms")),
            amenities: (formData.get("features") as string)
              .split(",")
              .map((f) => f.trim()),
          }),
    };

    try {
      const res = await fetch(`/api/properties/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProperty),
      });

      if (res.ok) {
        toast.success("Property updated successfully!");
        router.push("/admin/list");
        router.refresh();
      } else {
        toast.error("Failed to update property");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error updating property");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--brand-blue)]" />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="max-w-4xl animate-fade-in-up p-8">
        <p className="text-red-600">Property not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl animate-fade-in-up">
      <div className="mb-8 flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
        >
          <ArrowLeft className="w-6 h-6 text-gray-900 dark:text-gray-100" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Edit Listing
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Update your property details
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-800 space-y-8"
      >
        {/* Property Type Info */}
        <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-900 p-4 rounded-xl">
          <p className="text-sm text-blue-800 dark:text-blue-300">
            <span className="font-bold">Type:</span>{" "}
            {property?.type === "real-estate" ? "Real Estate" : "Airbnb"}
          </p>
        </div>

        {/* Core Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
              Listing Title
            </label>
            <input
              required
              name="title"
              type="text"
              defaultValue={property?.title || ""}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
              Location
            </label>
            <input
              required
              name="location"
              type="text"
              defaultValue={property?.location || ""}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
              Price ({property?.type === "airbnb" ? "Per Night" : "Total"})
            </label>
            <input
              required
              name="price"
              type="number"
              defaultValue={property?.price || 0}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
            />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
            Full Description
          </label>
          <textarea
            required
            name="description"
            rows={5}
            defaultValue={property?.description || ""}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
          ></textarea>
        </div>

        {/* Status */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
            Status
          </label>
          <select
            name="status"
            defaultValue={property?.status || "available"}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
          >
            <option value="available">Available</option>
            <option value="sold">Sold</option>
            <option value="rented">Rented</option>
          </select>
        </div>

        {/* Details based on Type */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-gray-50 dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
          {property?.type === "real-estate" && (
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                Property Type
              </label>
              <select
                name="propertyType"
                defaultValue={property?.propertyType || ""}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
              >
                <option value="house">House / Duplex</option>
                <option value="land">Land</option>
                <option value="commercial">Commercial Space</option>
              </select>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
              Bedrooms
            </label>
            <input
              name="bedrooms"
              type="number"
              defaultValue={property?.bedrooms || 0}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
              Bathrooms
            </label>
            <input
              name="bathrooms"
              type="number"
              defaultValue={property?.bathrooms || 0}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
            />
          </div>

          {property?.type === "real-estate" && (
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                Area (e.g. 500 sqm)
              </label>
              <input
                name="area"
                type="text"
                defaultValue={property?.area || ""}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
              />
            </div>
          )}

          {property?.type === "airbnb" && (
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                Max Guests
              </label>
              <input
                name="guests"
                type="number"
                defaultValue={property?.guests || 2}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
              />
            </div>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
            Features / Amenities (Comma separated)
          </label>
          <input
            required
            name="features"
            type="text"
            defaultValue={(property?.features || []).join(", ")}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
          />
        </div>

        {/* Media Management */}
        <div className="space-y-4 border-2 border-dashed border-gray-200 rounded-xl p-6">
          <h3 className="text-sm font-bold text-gray-700 block mb-2 text-center">
            Media Management
          </h3>

          {/* Existing Media Display */}
          {(images.length > 0 || videos.length > 0 || documents.length > 0) && (
            <div className="space-y-4 mb-4 pb-4 border-b border-gray-200">
              {images.length > 0 && (
                <div>
                  <p className="text-xs font-bold text-gray-600 mb-2">
                    Images ({images.length})
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {images.map((url, idx) => (
                      <div key={idx} className="relative group">
                        <Image
                          src={url}
                          alt={`Image ${idx}`}
                          width={160}
                          height={96}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setImages(images.filter((_, i) => i !== idx))
                          }
                          className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {videos.length > 0 && (
                <div>
                  <p className="text-xs font-bold text-gray-600 mb-2">
                    Videos ({videos.length})
                  </p>
                  <div className="space-y-2">
                    {videos.map((url, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between bg-gray-100 p-2 rounded-lg"
                      >
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 text-sm truncate hover:underline"
                        >
                          Video {idx + 1}
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            setVideos(videos.filter((_, i) => i !== idx))
                          }
                          className="text-red-600 hover:text-red-800"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {documents.length > 0 && (
                <div>
                  <p className="text-xs font-bold text-gray-600 mb-2">
                    Documents ({documents.length})
                  </p>
                  <div className="space-y-2">
                    {documents.map((url, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between bg-gray-100 p-2 rounded-lg"
                      >
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 text-sm truncate hover:underline"
                        >
                          Document {idx + 1}
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            setDocuments(documents.filter((_, i) => i !== idx))
                          }
                          className="text-red-600 hover:text-red-800"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Upload Widgets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Image Upload */}
            <CldUploadWidget
              uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
              options={{ resourceType: "image", multiple: true }}
              onSuccess={(result: CloudinaryUploadWidgetResults) => {
                const info = result.info as { secure_url: string } | undefined;
                if (info && info.secure_url) {
                  setImages((prev) => [...prev, info.secure_url]);
                }
              }}
            >
              {({ open }) => (
                <button
                  type="button"
                  onClick={() => open()}
                  className="flex flex-col items-center justify-center p-4 bg-blue-50 text-[var(--brand-blue)] rounded-xl hover:bg-blue-100 transition border border-transparent"
                >
                  <ImagePlus className="w-8 h-8 mb-2" />
                  <span className="font-bold text-sm">Add Images</span>
                </button>
              )}
            </CldUploadWidget>

            {/* Video Upload */}
            <CldUploadWidget
              uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
              options={{ resourceType: "video", multiple: true }}
              onSuccess={(result: CloudinaryUploadWidgetResults) => {
                const info = result.info as { secure_url: string } | undefined;
                if (info && info.secure_url) {
                  setVideos((prev) => [...prev, info.secure_url]);
                }
              }}
            >
              {({ open }) => (
                <button
                  type="button"
                  onClick={() => open()}
                  className="flex flex-col items-center justify-center p-4 bg-purple-50 text-purple-600 rounded-xl hover:bg-purple-100 transition border border-transparent"
                >
                  <Video className="w-8 h-8 mb-2" />
                  <span className="font-bold text-sm">Add Videos</span>
                </button>
              )}
            </CldUploadWidget>

            {/* PDF Upload */}
            <CldUploadWidget
              uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
              options={{
                resourceType: "raw",
                multiple: true,
              }}
              onSuccess={(result: CloudinaryUploadWidgetResults) => {
                const info = result.info as { secure_url: string } | undefined;
                if (info && info.secure_url) {
                  setDocuments((prev) => [...prev, info.secure_url]);
                }
              }}
            >
              {({ open }) => (
                <button
                  type="button"
                  onClick={() => open()}
                  className="flex flex-col items-center justify-center p-4 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition border border-transparent"
                >
                  <FileText className="w-8 h-8 mb-2" />
                  <span className="font-bold text-sm">Add PDFs</span>
                </button>
              )}
            </CldUploadWidget>
          </div>
        </div>

        <button
          disabled={isSubmitting}
          type="submit"
          className="w-full bg-[var(--brand-blue)] text-white font-bold text-lg px-8 py-4 rounded-xl hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 disabled:bg-blue-300 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Save className="w-5 h-5" />
          )}
          {isSubmitting ? "Updating..." : "Update Listing"}
        </button>
      </form>
    </div>
  );
}
