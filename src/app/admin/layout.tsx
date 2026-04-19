"use client";

import Link from "next/link";
import { Home, List, PlusCircle, Image as ImageIcon, LogOut, X, Menu } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useClerk } from "@clerk/nextjs";
import { Toaster } from "react-hot-toast";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { signOut } = useClerk();

  return (
    <div className="flex min-h-screen transition-colors duration-300">
      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-gray-900 text-white flex flex-col z-50 transition-transform duration-300 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        <div className="p-6 border-b border-gray-800 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-[var(--brand-blue)] rounded-lg flex items-center justify-center text-white font-bold text-sm">
              MH
            </div>
            <div>
              <h1 className="font-bold text-lg text-white leading-tight">
                Admin
              </h1>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <div className="hidden md:block scale-90">
              <ThemeToggle />
            </div>
            <button
              className="md:hidden text-gray-400 hover:text-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <Link
            href="/admin"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded-xl text-gray-300 font-medium transition-colors"
          >
            <Home className="w-5 h-5 text-gray-400" /> Dashboard
          </Link>
          <Link
            href="/admin/add"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded-xl text-gray-300 font-medium transition-colors"
          >
            <PlusCircle className="w-5 h-5 text-gray-400" /> Add Property
          </Link>
          <Link
            href="/admin/list"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded-xl text-gray-300 font-medium transition-colors"
          >
            <List className="w-5 h-5 text-gray-400" /> All Listings
          </Link>
          <Link
            href="/admin/gallery"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-800 rounded-xl text-gray-300 font-medium transition-colors"
          >
            <ImageIcon className="w-5 h-5 text-gray-400" /> Interior Gallery
          </Link>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button
            onClick={() => signOut({ redirectUrl: "/admin/sign-in" })}
            className="flex items-center gap-3 px-4 py-3 w-full text-left hover:bg-red-500/10 rounded-xl text-red-400 font-medium transition-colors"
          >
            <LogOut className="w-5 h-5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="md:hidden bg-gray-900 text-white p-4 flex justify-between items-center sticky top-0 z-30 shadow-md">
          <div className="font-bold text-lg flex items-center gap-2">
            <div className="w-8 h-8 bg-[var(--brand-blue)] rounded-lg flex items-center justify-center text-white font-bold text-sm">
              MH
            </div>
            Admin
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <button onClick={() => setIsMobileMenuOpen(true)}>
              <Menu className="w-7 h-7" />
            </button>
          </div>
        </header>

        <div className="p-4 md:p-8 overflow-x-hidden">{children}</div>
      </main>
      <Toaster position="top-right" />
    </div>
  );
}
