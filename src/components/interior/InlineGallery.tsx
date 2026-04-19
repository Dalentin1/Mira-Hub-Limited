"use client";

import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { getGalleryImages } from "@/lib/gallery";

interface Gallery {
  id: string;
  title: string;
  description: string;
  featured_image: string;
  images: string[];
}

interface InlineGalleryProps {
  gallery: Gallery;
  onClose: () => void;
  onExpand: (index: number) => void;
}

export default function InlineGallery({ gallery, onClose, onExpand }: InlineGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const allImages = getGalleryImages(gallery.featured_image, gallery.images);
  const currentImage = allImages[activeIndex];

  return (
    <div className="w-full bg-gray-900/40 p-2 md:p-3 rounded-[2xl] border border-white/10 shadow-2xl animate-fade-in-up">
      {/* Main Large Inline Image */}
      <div 
        className="relative w-full aspect-video md:h-[65vh] rounded-xl overflow-hidden cursor-zoom-in group mb-4 bg-black"
        onClick={() => onExpand(activeIndex)}
      >
        {/* Overlay Header and Close Button over the Image */}
        <div className="absolute top-0 left-0 w-full p-4 md:p-6 bg-gradient-to-b from-black/80 via-black/40 to-transparent flex justify-between items-start z-10 pointer-events-none transition-opacity">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white drop-shadow-md">{gallery.title}</h3>
            <p className="text-gray-300 drop-shadow-md text-sm md:text-base mt-1">{gallery.description}</p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="w-10 h-10 md:w-12 md:h-12 pointer-events-auto rounded-full bg-red-500/80 hover:bg-red-500 text-white flex items-center justify-center transition-all shadow-xl"
            title="Close Gallery Project"
          >
            <X className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>

        <Image
          src={currentImage}
          alt={gallery.title}
          fill
          sizes="100vw"
          className="object-cover lg:group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-black/0 lg:group-hover:bg-black/20 font-bold transition-all flex items-center justify-center">
             <span className="opacity-0 lg:group-hover:opacity-100 text-white bg-black/60 px-4 py-2 rounded-full backdrop-blur-md transition-opacity">
                Click to expand
             </span>
        </div>
      </div>

      {/* Thumbnails Row */}
      {allImages.length > 1 && (
        <div className="flex gap-4 overflow-x-auto snap-x py-2 px-2 custom-scrollbar">
          {allImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`relative shrink-0 w-28 h-20 md:w-40 md:h-28 rounded-xl overflow-hidden snap-center transition-all duration-300 border-2 ${
                activeIndex === idx
                  ? "border-[var(--brand-brown)] shadow-lg shadow-orange-900/50 scale-105 opacity-100"
                  : "border-transparent opacity-50 lg:hover:opacity-100"
              }`}
            >
              <Image
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                fill
                sizes="160px"
                className="object-cover"
              />
              {activeIndex === idx && (
                <div className="absolute inset-x-0 bottom-0 h-1 bg-[var(--brand-brown)]"></div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
