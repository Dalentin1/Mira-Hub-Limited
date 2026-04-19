"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Save, ImagePlus, Loader2, X } from "lucide-react";
import { CldUploadWidget } from "next-cloudinary";
import toast from "react-hot-toast";

export default function InteriorGalleryPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const MAX_IMAGES = 5;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (images.length === 0) {
      toast.error("Please upload at least 1 image");
      return;
    }

    setIsSubmitting(true);

    const galleryData = {
      title,
      description,
      images,
      image_count: images.length,
      featured_image: images[0],
    };

    try {
      const res = await fetch("/api/galleries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(galleryData),
      });

      if (res.ok) {
        toast.success("Gallery uploaded successfully!");
        router.push("/admin");
        router.refresh();
      } else {
        toast.error("Failed to save gallery. Check console.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error saving gallery.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="max-w-2xl animate-fade-in-up">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Add Interior Gallery
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Upload up to {MAX_IMAGES} photos of your interior designs with a
          description.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 space-y-6"
      >
        {/* Gallery Title */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
            Gallery Title *
          </label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            placeholder="e.g. Modern Living Room Renovation"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
            Description *
          </label>
          <textarea
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder="Describe the interior design, materials used, inspiration, etc..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Image Upload */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
              Upload Images ({images.length}/{MAX_IMAGES}) *
            </label>
            {images.length < MAX_IMAGES && (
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
                    if (images.length < MAX_IMAGES) {
                      setImages((prev) => [...prev, info.secure_url]);
                      toast.success("Image uploaded successfully!");
                    } else {
                      toast.error(`Maximum ${MAX_IMAGES} images allowed`);
                    }
                  }
                }}
              >
                {({ open }) => (
                  <button
                    type="button"
                    onClick={() => open()}
                    className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold flex items-center gap-2 transition-colors"
                  >
                    <ImagePlus className="w-4 h-4" /> Add Image
                  </button>
                )}
              </CldUploadWidget>
            )}
          </div>

          {/* Image Preview Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {images.map((img, idx) => (
              <div key={idx} className="relative group">
                <Image
                  src={img}
                  alt={`Interior ${idx + 1}`}
                  width={320}
                  height={128}
                  className="w-full h-32 object-cover rounded-lg border border-gray-200 dark:border-gray-700"
                />
                <button
                  type="button"
                  onClick={() => setImages(images.filter((_, i) => i !== idx))}
                  className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white p-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
                <span className="absolute bottom-1 left-1 bg-gray-900 bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                  {idx + 1}
                </span>
              </div>
            ))}
          </div>

          {images.length === 0 && (
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 text-center">
              <p className="text-gray-500 dark:text-gray-400">
                Click Add Image to upload interior photos
              </p>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          disabled={
            isSubmitting || images.length === 0 || !title || !description
          }
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed text-white font-bold px-8 py-3 rounded-xl transition-colors shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Save className="w-5 h-5" />
          )}
          {isSubmitting ? "Uploading..." : "Save Gallery"}
        </button>
      </form>
    </div>
  );
}
