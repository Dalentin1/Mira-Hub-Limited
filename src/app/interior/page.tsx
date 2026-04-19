"use client";

import { Paintbrush, Ruler, Sparkles, Move } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import ProjectGalleryModal from "@/components/interior/ProjectGalleryModal";
import InlineGallery from "@/components/interior/InlineGallery";

interface Gallery {
  id: string;
  title: string;
  description: string;
  featured_image: string;
  images: string[];
}

export default function InteriorDecorationPage() {
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedGallery, setSelectedGallery] = useState<Gallery | null>(null);
  const [fullScreenData, setFullScreenData] = useState<{gallery: Gallery, index: number} | null>(null);

  useEffect(() => {
    async function fetchGalleries() {
      try {
        const response = await fetch("/api/galleries");
        if (response.ok) {
          const data = await response.json();
          setGalleries(data);
        }
      } catch (error) {
        console.error("Failed to fetch galleries:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchGalleries();
  }, []);

  // Use fetched galleries, or fall back to hardcoded if empty
  const displayGalleries =
    galleries.length > 0
      ? galleries
      : [
          {
            id: "1",
            title: "Lekki Mansion Living Area",
            description: "Luxury living room with contemporary design",
            featured_image:
              "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
            images: [],
          },
          {
            id: "2",
            title: "Modern Minimalist Kitchen",
            description: "Clean and elegant kitchen design",
            featured_image:
              "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=800&q=80",
            images: [],
          },
          {
            id: "3",
            title: "Skyview Master Bedroom",
            description: "Serene and sophisticated bedroom space",
            featured_image:
              "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80",
            images: [],
          },
        ];

  return (
    <div className="flex flex-col w-full min-h-screen pb-24 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] w-full">
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury living room interior design"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-gray-900/90 to-gray-900/40"></div>

        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl text-white">
              <div className="inline-block bg-[var(--brand-brown)] px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6 animate-fade-in-up">
                Premium Interior Design
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-md animate-fade-in-up delay-100">
                Transforming Spaces.
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-8 animate-fade-in-up delay-200">
                Mira Hub combines luxury, comfort, and functionality to bring
                your dream spaces to life. From residential homes to commercial
                offices.
              </p>
              <Link
                href="/contact"
                className="inline-block bg-[var(--brand-brown)] text-white font-bold px-8 py-4 rounded-xl hover:bg-orange-800 transition-colors shadow-lg animate-fade-in-up delay-300"
              >
                Book a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="container mx-auto px-4 mt-20 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Our Design Philosophy
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            We believe every space has a story. Our expert interior designers
            work closely with you to curate environments that reflect your
            personality while maximizing utility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white dark:bg-gray-900 p-8 rounded-[2xl] shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-800 lg:hover:-translate-y-2 transition-transform duration-300">
            <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-[var(--brand-brown)] mb-6">
              <Ruler className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">
              Space Planning
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Optimizing layouts for the best flow, ensuring every square meter
              of your property serves a purpose.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 p-8 rounded-[2xl] shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-800 lg:hover:-translate-y-2 transition-transform duration-300">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-[var(--brand-blue)] mb-6">
              <Sparkles className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">
              Luxury Makeovers
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Complete transformations of existing spaces, bringing in modern
              aesthetics, lighting, and premium finishes.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 p-8 rounded-[2xl] shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-800 lg:hover:-translate-y-2 transition-transform duration-300">
            <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-6">
              <Paintbrush className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">
              Color & Styling
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Masterful selection of palettes, wallpapers, and textures to set
              the exact mood and ambiance you desire.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 p-8 rounded-[2xl] shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-800 lg:hover:-translate-y-2 transition-transform duration-300">
            <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 mb-6">
              <Move className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">
              Custom Furniture
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Bespoke furnishings tailored to fit your space perfectly, sourced
              from top manufacturers globally.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Gallery Preview */}
      <section className="bg-gray-900 dark:bg-gray-950 border-t border-gray-800 text-white mt-24 py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-4">Recent Projects</h2>
              <p className="text-gray-400 text-lg">
                A glimpse into spaces we have elevated.
              </p>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-400">Loading projects...</p>
            </div>
          ) : selectedGallery ? (
            <div className="animate-fade-in-up">
              <InlineGallery 
                gallery={selectedGallery} 
                onClose={() => setSelectedGallery(null)} 
                onExpand={(index) => setFullScreenData({ gallery: selectedGallery, index })}
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {displayGalleries.slice(0, 3).map((gallery) => (
                <div
                  key={gallery.id}
                  onClick={() => setSelectedGallery(gallery)}
                  className="h-80 cursor-pointer rounded-[2xl] overflow-hidden group relative"
                >
                  <Image
                    src={gallery.featured_image}
                    alt={gallery.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="w-full h-full object-cover lg:group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-gray-900/80 via-transparent to-transparent"></div>
                  
                  {/* Plus Badge for multiple images */}
                  {gallery.images && gallery.images.length > 0 && (
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-sm font-bold border border-white/20 shadow-lg">
                      +{gallery.images.length}
                    </div>
                  )}

                  <div className="absolute bottom-6 left-6">
                    <div className="font-bold text-xl">{gallery.title}</div>
                    <p className="text-gray-300 text-sm mt-1">
                      {gallery.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Render the full-screen modal separately */}
      {fullScreenData && (
        <ProjectGalleryModal 
          isOpen={true} 
          onClose={() => setFullScreenData(null)} 
          gallery={fullScreenData.gallery} 
          initialIndex={fullScreenData.index}
        />
      )}
    </div>
  );
}
