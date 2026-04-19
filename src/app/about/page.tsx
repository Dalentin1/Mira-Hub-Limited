import { ShieldCheck, Target, Users, Award } from 'lucide-react';
import Link from 'next/link';
import Image from "next/image";

export default function AboutPage() {
    return (
        <div className="flex flex-col w-full min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[60vh] md:h-[70vh] w-full">
                <Image
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80"
                    alt="About Mira Hub"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-r from-gray-900/90 to-gray-900/40"></div>

                <div className="absolute inset-0 flex items-center">
                    <div className="container mx-auto px-4">
                        <div className="max-w-2xl text-white">
                            <div className="inline-block bg-[var(--brand-accent)] px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6 animate-fade-in-up text-gray-900">
                                Who We Are
                            </div>
                            <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-md animate-fade-in-up delay-100">
                                About Mira Hub Limited.
                            </h1>
                            <p className="text-xl md:text-2xl text-gray-200 animate-fade-in-up delay-200">
                                Your premier partner in real estate acquisition, global ticketing, and luxury interior design.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-24">
                <div className="container mx-auto px-4 max-w-5xl text-lg text-gray-700 dark:text-gray-300 leading-relaxed space-y-8">
                    <div className="flex items-center gap-4 bg-blue-50 dark:bg-gray-900 p-6 rounded-2xl border border-blue-100 dark:border-gray-800 w-full mb-12">
                        <ShieldCheck className="w-12 h-12 text-[var(--brand-blue)] flex-shrink-0" />
                        <div>
                            <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Registered Business</p>
                            <p className="text-2xl font-black text-gray-900 dark:text-gray-100">RC: 8659391</p>
                        </div>
                    </div>

                    <p>
                        Welcome to <strong>Mira Hub Limited</strong>, your trusted platform for premium lifestyle and property services. Founded with a vision to simplify complex transactions, we serve as the ultimate bridge between our clients and their desired assets.
                    </p>

                    <p>
                        Whether you are a first-time homebuyer looking for genuine land in choice locations, a frequent traveler in need of seamless flight reservations, or a homeowner looking to breathe new life into your space through exceptional interior decoration, we have the expertise to deliver.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-16">
                        <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800">
                            <Target className="w-10 h-10 text-[var(--brand-brown)] mb-6" />
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Our Mission</h3>
                            <p className="text-gray-600 dark:text-gray-400">To provide transparent, top-tier services that eliminate the stress of property acquisition, travel planning, and home improvement for our clients nationwide.</p>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800">
                            <Users className="w-10 h-10 text-[var(--brand-blue)] mb-6" />
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Our Vision</h3>
                            <p className="text-gray-600 dark:text-gray-400">To be the most reliable and sought-after plug for comprehensive real estate, ticketing, and design solutions in Nigeria and beyond.</p>
                        </div>
                    </div>

                    <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mt-16 mb-6">Why Trust Us?</h2>
                    <ul className="space-y-4">
                        <li className="flex gap-4">
                            <Award className="w-6 h-6 text-[var(--brand-accent)] flex-shrink-0 mt-1" />
                            <p><strong>Fully Verified:</strong> Operating under RC: 8659391, we maintain the highest standards of legal and professional compliance.</p>
                        </li>
                        <li className="flex gap-4">
                            <Award className="w-6 h-6 text-[var(--brand-accent)] flex-shrink-0 mt-1" />
                            <p><strong>Client-Centric Approach:</strong> Your satisfaction is our primary metric for success. We tailor every service strictly to your unique needs.</p>
                        </li>
                        <li className="flex gap-4">
                            <Award className="w-6 h-6 text-[var(--brand-accent)] flex-shrink-0 mt-1" />
                            <p><strong>Diverse Expertise:</strong> From navigating complex property laws to curating stunning interior aesthetics, our team handles it all.</p>
                        </li>
                    </ul>

                    <div className="mt-16 text-center">
                        <Link href="/contact" className="inline-block bg-[var(--brand-brown)] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-900 transition-all shadow-xl">
                            Get In Touch With Us
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
