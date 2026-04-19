"use client";

import { useState } from "react";
import Image from "next/image";
import ProjectGalleryModal from "@/components/interior/ProjectGalleryModal";
import { ZoomIn } from "lucide-react";
import { normalizeImageList } from "@/lib/gallery";

interface PropertyGalleryClientProps {
  images: string[];
  title: string;
}

export default function PropertyGalleryClient({ images, title }: PropertyGalleryClientProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const normalizedImages = normalizeImageList(images);

  if (normalizedImages.length <= 1) {
    return null;
  }

  // Map the property images into the format ProjectGalleryModal expects
  const galleryData = {
    id: "property-gallery",
    title: title,
    description: "Property Image Gallery",
    featured_image: normalizedImages[0],
    images: normalizedImages.slice(1),
  };

  const handleImageClick = (index: number) => {
    setSelectedIndex(index);
    setModalOpen(true);
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
        Gallery
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {normalizedImages.slice(1).map((img, idx) => {
          const imageIndex = idx + 1;
          return (
          <div
            key={idx}
            onClick={() => handleImageClick(imageIndex)}
            className="h-48 rounded-2xl overflow-hidden shadow-sm border dark:border-gray-800 cursor-pointer relative group"
          >
            <Image
              src={img}
              alt={`${title} detail ${imageIndex + 1}`}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover lg:group-hover:scale-110 transition-transform duration-500"
            />
            
            {/* Overlay that appears on hover to hint it's clickable */}
            <div className="absolute inset-0 bg-black/0 lg:group-hover:bg-black/30 transition-all flex items-center justify-center">
              <span className="opacity-0 lg:group-hover:opacity-100 text-white bg-black/60 p-3 rounded-full backdrop-blur-md transition-opacity transform scale-90 lg:group-hover:scale-100 duration-300">
                <ZoomIn className="w-6 h-6" />
              </span>
            </div>
          </div>
          );
        })}
      </div>

      {/* Render the full-screen modal separately */}
      {modalOpen && (
        <ProjectGalleryModal
          isOpen={true}
          onClose={() => setModalOpen(false)}
          gallery={galleryData}
          initialIndex={selectedIndex}
        />
      )}
    </div>
  );
}
