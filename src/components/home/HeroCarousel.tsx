"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

// Predefined high-quality property images for the background
const BACKGROUND_IMAGES = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
  "https://images.unsplash.com/photo-1613553507747-5f8d62ad5904?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
];

// User-provided professional portraits with transparent backgrounds and custom positioning
const HERO_PORTRAITS = [
  {
    src: "/images/heroes/hero1.png",
    // First image: Head at red top marker, shifted left to red vertical line
    // Pushing image fully to the right border by using origin-bottom-right and adjusting translates
    customStyles:
      "origin-bottom-right scale-[1.10] md:scale-[1.15] lg:scale-[1.20] xl:scale-[1.20] 2xl:scale-[1.30] translate-y-0 translate-x-0",
  },
  {
    src: "/images/heroes/hero2.png",
    // Second image (Pink Dress): Move down and left according to red lines
    customStyles:
      "origin-bottom-right scale-[1.10] md:scale-[1.15] lg:scale-[1.20] xl:scale-[1.20] 2xl:scale-[1.30] translate-y-[2%] translate-x-0",
  },
  {
    src: "/images/heroes/hero3.png",
    // Third image: Move down to the red line and move left to add space from the right margin
    customStyles:
      "origin-bottom-right scale-[1.05] md:scale-[1.10] lg:scale-[1.15] xl:scale-[1.15] 2xl:scale-[1.25] translate-y-[4%] translate-x-0",
  },
];

export function HeroCarousel() {
  const [bgIndex, setBgIndex] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);

  // Background timer (4s)
  useEffect(() => {
    const bgTimer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 4000);

    return () => clearInterval(bgTimer);
  }, []);

  // Portrait timer (8s)
  useEffect(() => {
    const heroTimer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_PORTRAITS.length);
    }, 8000);

    return () => clearInterval(heroTimer);
  }, []);

  return (
    <section className="relative w-full h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background: carousel images always visible, full opacity */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {BACKGROUND_IMAGES.map((src, index) => (
          <div
            key={`bg-${index}`}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
              index === bgIndex ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
      </div>
      {/* Tint overlay: same dark gradient in both modes for consistent look */}
      <div className="absolute inset-0 bg-linear-to-br from-gray-900/90 via-[var(--brand-brown)]/80 to-gray-900/90 z-1" />

      {/* Main Content & Portrait Container (CSS Grid) */}
      <div className="relative z-20 container mx-auto px-4 md:px-12 lg:px-24 xl:px-32 h-full grid grid-cols-1 md:grid-cols-2 grid-rows-[auto_1fr] md:grid-rows-1 items-end pb-0 pt-8 md:pt-0 gap-y-4 md:gap-y-0">
        {/* Left Column: Marketing Text */}
        <div className="flex flex-col justify-start md:justify-center items-center md:items-start text-center md:text-left h-auto md:h-full pb-0 md:pb-0 z-20 md:pt-32 lg:pt-0 w-full mb-4 md:mb-0">
          <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl 2xl:text-7xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight animate-fade-in-up max-w-[100%] md:max-w-none">
            Your Best <span className="text-[var(--brand-accent)]">Plug Ever</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-base lg:text-lg xl:text-xl 2xl:text-2xl text-white dark:text-gray-900 mb-8 max-w-[95%] sm:max-w-sm md:max-w-[90%] xl:max-w-lg font-medium animate-fade-in-up delay-100 drop-shadow-lg">
            We help you buy houses and land, make flight reservations, beautify
            your property and render premium Airbnb services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-fade-in-up delay-200">
            <Link
              href="/services"
              className="bg-[var(--brand-blue)] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[var(--brand-accent)] transition-all transform hover:-translate-y-1 shadow-xl shadow-blue-500/30 w-[95%] sm:w-auto text-center mx-auto sm:mx-0"
            >
              Explore Services
            </Link>
            <Link
              href="/contact"
              className="bg-white/20 backdrop-blur-md text-white dark:text-gray-900 border border-white/40 px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-gray-900 transition-all transform hover:-translate-y-1 w-[95%] sm:w-auto text-center mx-auto sm:mx-0 drop-shadow-lg"
            >
              Contact Us Today
            </Link>
          </div>
        </div>

        {/* Right Column: Hero Portraits */}
        {/* On Desktop/Tablet: Exists purely in the 2nd grid column. On Mobile: Fully visible below text */}
        <div className="relative bottom-0 w-full min-w-[300px] h-[100%] md:h-[70%] lg:h-[75%] xl:h-[80%] z-0 md:z-10 pointer-events-none block opacity-100 md:ml-auto">
          {HERO_PORTRAITS.map((hero, index) => (
            <div
              key={`hero-${index}`}
              className={`absolute bottom-0 right-0 w-full h-full transition-all duration-1000 ease-in-out transform ${
                index === heroIndex
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-12"
              }`}
            >
              <Image
                src={hero.src}
                alt="Professional Hero"
                fill
                className={`w-full h-full object-contain object-bottom md:object-bottom-right drop-shadow-2xl transition-transform duration-700 ${hero.customStyles}`}
                style={{
                  maskImage:
                    "linear-gradient(to top, rgba(0,0,0,1) 80%, rgba(0,0,0,0) 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to top, rgba(0,0,0,1) 80%, rgba(0,0,0,0) 100%)",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
