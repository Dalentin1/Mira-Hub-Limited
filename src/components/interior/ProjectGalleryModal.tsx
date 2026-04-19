"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { getGalleryImages } from "@/lib/gallery";

interface Gallery {
  id: string;
  title: string;
  description: string;
  featured_image: string;
  images: string[];
}

interface ProjectGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  gallery: Gallery | null;
  initialIndex?: number;
}

export default function ProjectGalleryModal({
  isOpen,
  onClose,
  gallery,
  initialIndex = 0,
}: ProjectGalleryModalProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const allImages = gallery
    ? getGalleryImages(gallery.featured_image, gallery.images)
    : [];

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  if (!isOpen || !gallery) return null;

  const currentIndex = Math.min(activeIndex, Math.max(allImages.length - 1, 0));

  const handlePrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
  };

  const currentImage = allImages[currentIndex];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Dynamic blurred background layer */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-500 scale-110"
        style={{ backgroundImage: `url(${currentImage})` }}
      />
      {/* Overlay to darken and blur further so the main content stands out */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-3xl"
        onClick={onClose}
      />

      {/* Top Right Close Button */}
      <button
        onClick={onClose}
        className="absolute top-28 right-6 lg:top-28 lg:right-12 z-50 w-12 h-12 rounded-full bg-black/40 hover:bg-red-500/80 text-white flex items-center justify-center transition-colors border border-white/20 shadow-xl backdrop-blur-md"
      >
        <X className="w-8 h-8" />
      </button>

      {/* Main Modal Content */}
      <div className="relative z-10 w-full h-[100dvh] flex flex-col items-center justify-center p-4">
        {/* Main large image display */}
        <div className="relative w-full h-[75vh] flex items-center justify-center group pointer-events-none mt-12">
          {allImages.length > 1 && (
            <button
              onClick={handlePrevious}
            className="absolute left-4 lg:left-12 w-14 h-14 rounded-full bg-black/50 hover:bg-[var(--brand-brown)] hover:text-white text-white backdrop-blur-md flex items-center justify-center transition-all shadow-2xl border border-white/20 z-20 pointer-events-auto"
          >
            <ChevronLeft className="w-10 h-10 -ml-1" />
          </button>
          )}

          <Image
            src={currentImage}
            alt={`${gallery.title} image ${currentIndex + 1}`}
            fill
            sizes="100vw"
            className="object-contain drop-shadow-2xl transition-all duration-300 transform select-none pointer-events-auto"
          />

          {allImages.length > 1 && (
            <button
              onClick={handleNext}
              className="absolute right-4 lg:right-12 w-14 h-14 rounded-full bg-black/50 hover:bg-[var(--brand-brown)] hover:text-white text-white backdrop-blur-md flex items-center justify-center transition-all shadow-2xl border border-white/20 z-20 pointer-events-auto"
            >
              <ChevronRight className="w-10 h-10 ml-1" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
