import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300 py-16 border-t border-[var(--brand-brown)] dark:border-gray-900">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
                {/* Company Info */}
                <div className="col-span-1 md:col-span-2 space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-[var(--brand-blue)] rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg ring-4 ring-[var(--brand-blue)]/20">
                            MH
                        </div>
                        <div>
                            <h2 className="font-bold text-2xl text-white">Mira Hub Limited</h2>
                            <p className="text-sm font-medium text-[var(--brand-accent)] tracking-wide">RC: 8659391</p>
                        </div>
                    </div>
                    <p className="max-w-md leading-relaxed">
                        Your best plug ever. We help you buy houses and land, make your flight reservations, beautify your property and render professional Airbnb services.
                    </p>
                    <div className="flex gap-4 pt-2">
                        <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[var(--brand-blue)] hover:text-white transition-all">
                            <Facebook className="w-5 h-5" />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#E1306C] hover:text-white transition-all">
                            <Instagram className="w-5 h-5" />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-black hover:text-white transition-all">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" /></svg>
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="space-y-4">
                    <h3 className="font-bold text-white text-lg border-b border-gray-800 pb-2 inline-block">Our Services</h3>
                    <ul className="space-y-3 font-medium">
                        <li><Link href="/real-estate" className="hover:text-[var(--brand-blue)] transition-colors inline-block transform hover:translate-x-1">Real Estate</Link></li>
                        <li><Link href="/ticketing" className="hover:text-[var(--brand-blue)] transition-colors inline-block transform hover:translate-x-1">Ticketing & Flights</Link></li>
                        <li><Link href="/interior" className="hover:text-[var(--brand-blue)] transition-colors inline-block transform hover:translate-x-1">Interior Decoration</Link></li>
                        <li><Link href="/airbnb" className="hover:text-[var(--brand-blue)] transition-colors inline-block transform hover:translate-x-1">Airbnb Services</Link></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div className="space-y-4">
                    <h3 className="font-bold text-white text-lg border-b border-gray-800 pb-2 inline-block">Contact Us</h3>
                    <ul className="space-y-4 font-medium">
                        <li className="flex gap-3 group">
                            <Phone className="w-5 h-5 text-[var(--brand-blue)] group-hover:scale-110 transition-transform flex-shrink-0" />
                            <div className="flex flex-col">
                                <a href="tel:+2348030719628" className="hover:text-white transition-colors">+234 803 071 9628</a>
                                <a href="tel:+2349012934533" className="hover:text-white transition-colors">+234 901 293 4533</a>
                            </div>
                        </li>
                        <li className="flex items-center gap-3 group">
                            <Mail className="w-5 h-5 text-[var(--brand-blue)] group-hover:scale-110 transition-transform flex-shrink-0" />
                            <a href="mailto:mirahublimited@gmail.com" className="hover:text-white transition-colors break-all">mirahublimited@gmail.com</a>
                        </li>
                        <li className="flex gap-3 group">
                            <MapPin className="w-5 h-5 text-[var(--brand-blue)] group-hover:scale-110 transition-transform flex-shrink-0" />
                            <span>Available Nationwide</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-sm text-center text-gray-500">
                <p>&copy; {new Date().getFullYear()} Mira Hub Limited. All rights reserved.</p>
            </div>
        </footer>
    );
}
