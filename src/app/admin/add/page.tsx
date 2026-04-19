"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, ImagePlus, Loader2, Video, FileText } from "lucide-react";
import { CldUploadWidget } from "next-cloudinary";
import toast from "react-hot-toast";

export default function AddPropertyPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [type, setType] = useState<"real-estate" | "airbnb">("real-estate");

  // Cloudinary media payload
  const [images, setImages] = useState<string[]>([]);
  const [videos, setVideos] = useState<string[]>([]);
  const [documents, setDocuments] = useState<string[]>([]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);

    const newProperty = {
      title: formData.get("title"),
      description: formData.get("description"),
      price: Number(formData.get("price")),
      location: formData.get("location"),
      type: type,
      status: "available",
      images: images,
      videos: videos,
      documents: documents,
      features: (formData.get("features") as string)
        .split(",")
        .map((f) => f.trim()),

      // Conditional fields
      ...(type === "real-estate"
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
      const res = await fetch("/api/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProperty),
      });

      if (res.ok) {
        toast.success("Property published successfully!");
        router.push("/admin");
        router.refresh();
      } else {
        toast.error("Failed to save property. Check console.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error saving property.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="max-w-4xl animate-fade-in-up">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Add New Listing
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Publish a new Real Estate property or Airbnb short-let directly to
          Neon.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-800 space-y-8"
      >
        {/* Listing Type Selection */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setType("real-estate")}
            className={`flex-1 py-4 rounded-xl font-bold border-2 transition-all ${
              type === "real-estate"
                ? "border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-gray-900 dark:text-blue-400"
                : "border-gray-100 dark:border-gray-700 text-gray-400 hover:border-gray-200 dark:hover:border-gray-600"
            }`}
          >
            Real Estate (Sale/Rent)
          </button>
          <button
            type="button"
            onClick={() => setType("airbnb")}
            className={`flex-1 py-4 rounded-xl font-bold border-2 transition-all ${
              type === "airbnb"
                ? "border-orange-500 bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400"
                : "border-gray-100 dark:border-gray-700 text-gray-400 hover:border-gray-200 dark:hover:border-gray-600"
            }`}
          >
            Airbnb (Short-let)
          </button>
        </div>

        <hr className="border-gray-100 dark:border-gray-800" />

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
              placeholder="e.g. Luxury 4 Bedroom Duplex"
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
              placeholder="e.g. Lekki Phase 1"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
              Price ({type === "airbnb" ? "Per Night" : "Total"})
            </label>
            <input
              required
              name="price"
              type="number"
              placeholder="Amount in Naira"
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
            placeholder="Describe the property..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
          ></textarea>
        </div>

        {/* Details based on Type */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-gray-50 dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
          {type === "real-estate" && (
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                Property Type
              </label>
              <select
                name="propertyType"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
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
              defaultValue="0"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
              Bathrooms
            </label>
            <input
              name="bathrooms"
              type="number"
              defaultValue="0"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
            />
          </div>

          {type === "real-estate" && (
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                Area (e.g. 500 sqm)
              </label>
              <input
                name="area"
                type="text"
                placeholder="Optional"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
              />
            </div>
          )}

          {type === "airbnb" && (
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                Max Guests
              </label>
              <input
                name="guests"
                type="number"
                defaultValue="2"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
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
            placeholder="e.g. Swimming Pool, 24/7 Power, Fast Wi-Fi"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)]"
          />
        </div>

        {/* Media Uploads via Cloudinary */}
        <div className="space-y-4 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-6">
          <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 block mb-2 text-center">
            Media Uploads (Cloudinary)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Image Upload */}
            <CldUploadWidget
              uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
              options={{ resourceType: "image", multiple: true }}
              onSuccess={(result) => {
                if (
                  result.info &&
                  typeof result.info === "object" &&
                  "secure_url" in result.info
                ) {
                  const info = result.info as { secure_url: string };
                  setImages((prev) => [...prev, info.secure_url]);
                }
              }}
            >
              {({ open }) => (
                <button
                  type="button"
                  onClick={() => open()}
                  className="flex flex-col items-center justify-center p-4 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/50 transition border border-transparent"
                >
                  <ImagePlus className="w-8 h-8 mb-2" />
                  <span className="font-bold text-sm">
                    Upload Images ({images.length})
                  </span>
                </button>
              )}
            </CldUploadWidget>

            {/* Video Upload */}
            <CldUploadWidget
              uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
              options={{ resourceType: "video", multiple: true }}
              onSuccess={(result) => {
                if (
                  result.info &&
                  typeof result.info === "object" &&
                  "secure_url" in result.info
                ) {
                  const info = result.info as { secure_url: string };
                  setVideos((prev) => [...prev, info.secure_url]);
                }
              }}
            >
              {({ open }) => (
                <button
                  type="button"
                  onClick={() => open()}
                  className="flex flex-col items-center justify-center p-4 bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl hover:bg-purple-100 dark:hover:bg-purple-900/50 transition border border-transparent"
                >
                  <Video className="w-8 h-8 mb-2" />
                  <span className="font-bold text-sm">
                    Upload Videos ({videos.length})
                  </span>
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
              onSuccess={(result) => {
                if (
                  result.info &&
                  typeof result.info === "object" &&
                  "secure_url" in result.info
                ) {
                  const info = result.info as { secure_url: string };
                  setDocuments((prev) => [...prev, info.secure_url]);
                }
              }}
            >
              {({ open }) => (
                <button
                  type="button"
                  onClick={() => open()}
                  className="flex flex-col items-center justify-center p-4 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/50 transition border border-transparent"
                >
                  <FileText className="w-8 h-8 mb-2" />
                  <span className="font-bold text-sm">
                    Upload PDFs ({documents.length})
                  </span>
                </button>
              )}
            </CldUploadWidget>
          </div>
        </div>

        <button
          disabled={isSubmitting || images.length === 0}
          type="submit"
          className="w-full bg-[var(--brand-blue)] text-white font-bold text-lg px-8 py-4 rounded-xl hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 disabled:bg-blue-300 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Save className="w-5 h-5" />
          )}
          {isSubmitting ? "Publishing Listing..." : "Publish Listing"}
        </button>
      </form>
    </div>
  );
}
