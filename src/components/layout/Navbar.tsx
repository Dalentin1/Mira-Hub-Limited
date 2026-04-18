"use client";

import Link from "next/link";
import {
  Plane,
  Home,
  Building,
  Phone,
  Menu,
  X,
  Paintbrush,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { usePathname } from "next/navigation";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/90 dark:bg-gray-950/90 border-b border-gray-100 dark:border-gray-800 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between relative z-50">
        <Link href="/" className="flex items-center gap-2 group z-50">
          <div className="w-10 h-10 bg-[var(--brand-blue)] rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:bg-[var(--brand-accent)] transition-colors">
            MH
          </div>
          <div>
            <h1 className="font-bold text-xl text-gray-900 dark:text-gray-100 leading-tight">
              Mira Hub
            </h1>
            <p className="text-xs text-[var(--brand-brown)] dark:text-gray-400 font-medium">
              Limited RC:8659391
            </p>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 font-medium text-gray-600 dark:text-gray-300">
          <Link
            href="/"
            className="hover:text-[var(--brand-blue)] dark:hover:text-[var(--brand-accent)] transition-colors"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="hover:text-[var(--brand-blue)] dark:hover:text-[var(--brand-accent)] transition-colors"
          >
            About
          </Link>
          <div className="flex gap-4 items-center">
            <Link
              href="/real-estate"
              className="flex items-center gap-1 hover:text-[var(--brand-blue)] dark:hover:text-[var(--brand-accent)] transition-colors"
            >
              <Home className="w-4 h-4" /> Real Estate
            </Link>
            <Link
              href="/interior"
              className="flex items-center gap-1 hover:text-[var(--brand-blue)] dark:hover:text-[var(--brand-accent)] transition-colors"
            >
              <Paintbrush className="w-4 h-4" /> Interior
            </Link>
            <Link
              href="/ticketing"
              className="flex items-center gap-1 hover:text-[var(--brand-blue)] dark:hover:text-[var(--brand-accent)] transition-colors"
            >
              <Plane className="w-4 h-4" /> Ticketing
            </Link>
          </div>
        </div>

        {/* Desktop Contact & Mobile Toggle */}
        <div className="flex items-center gap-4 z-50">
          {/* Admin Link (Hidden on mobile for cleaner UI, visible on desktop) */}
          <Link
            href="/admin"
            className="hidden md:flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-gray-900 dark:hover:text-gray-200 transition-colors uppercase tracking-wider border border-gray-700 px-3 py-1.5 rounded-full"
          >
            <ShieldCheck className="w-3 h-3" /> Admin
          </Link>

          <div className="hidden md:block">
            <ThemeToggle />
          </div>

          <Link
            href="/contact"
            className="hidden md:flex items-center gap-2 bg-[var(--brand-blue)] text-white px-5 py-2.5 rounded-full font-medium hover:bg-[var(--brand-accent)] transition-all transform hover:-translate-y-0.5 shadow-md shadow-blue-500/20"
          >
            <Phone className="w-4 h-4" />
            Contact
          </Link>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-600 hover:text-[var(--brand-blue)] transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-7 h-7" />
            ) : (
              <Menu className="w-7 h-7" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`lg:hidden absolute top-20 left-0 w-full bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800 shadow-xl transition-all duration-300 ease-in-out origin-top overflow-y-auto ${
          isMobileMenuOpen
            ? "opacity-100 scale-y-100 visible h-[calc(100vh-5rem)]"
            : "opacity-0 scale-y-0 invisible h-0"
        }`}
      >
        <div className="flex flex-col px-6 py-8 gap-6 text-lg font-medium text-gray-800 dark:text-gray-200 bg-gray-50/50 dark:bg-gray-950/50 backdrop-blur-xl min-h-full">
          <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-800 pb-4">
            <span className="font-bold text-gray-500 dark:text-gray-400 text-sm tracking-wider uppercase">
              Menu
            </span>
            <ThemeToggle />
          </div>
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:text-[var(--brand-blue)] transition-colors border-b border-gray-200 dark:border-gray-800 pb-4"
          >
            Home
          </Link>
          <Link
            href="/about"
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:text-[var(--brand-blue)] transition-colors border-b border-gray-200 dark:border-gray-800 pb-4"
          >
            About Us
          </Link>
          <Link
            href="/services"
            onClick={() => setIsMobileMenuOpen(false)}
            className="hover:text-[var(--brand-blue)] transition-colors border-b border-gray-200 dark:border-gray-800 pb-4"
          >
            Our Services
          </Link>

          <div className="flex flex-col gap-4 mt-2 border-b border-gray-200 dark:border-gray-800 pb-6">
            <Link
              href="/real-estate"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 hover:text-[var(--brand-blue)] transition-colors bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm"
            >
              <div className="bg-blue-50 dark:bg-blue-900/30 text-[var(--brand-blue)] p-2 rounded-xl">
                <Home className="w-5 h-5" />
              </div>
              Browse Real Estate
            </Link>

            <Link
              href="/airbnb"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 hover:text-[var(--brand-blue)] transition-colors bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm"
            >
              <div className="bg-orange-50 dark:bg-orange-900/30 text-orange-500 p-2 rounded-xl">
                <Building className="w-5 h-5" />
              </div>
              Premium Short-lets
            </Link>

            <Link
              href="/interior"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 hover:text-[var(--brand-blue)] transition-colors bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm"
            >
              <div className="bg-green-50 dark:bg-green-900/30 text-green-600 p-2 rounded-xl">
                <Paintbrush className="w-5 h-5" />
              </div>
              Interior Design
            </Link>

            <Link
              href="/ticketing"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 hover:text-[var(--brand-blue)] transition-colors bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm"
            >
              <div className="bg-stone-50 dark:bg-stone-900/30 text-[var(--brand-brown)] p-2 rounded-xl">
                <Plane className="w-5 h-5" />
              </div>
              Flight Ticketing
            </Link>
          </div>

          <Link
            href="/admin"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200 transition-colors py-2"
          >
            <ShieldCheck className="w-5 h-5" /> Admin Dashboard
          </Link>

          <Link
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-4 mb-12 flex justify-center items-center gap-2 bg-[var(--brand-blue)] text-white px-6 py-4 rounded-2xl font-bold hover:bg-[var(--brand-accent)] transition-all shadow-lg shadow-blue-500/20"
          >
            <Phone className="w-5 h-5" />
            Contact Us
          </Link>
        </div>
      </div>
    </nav>
  );
}
