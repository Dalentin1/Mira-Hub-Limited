import Link from 'next/link';
import Image from "next/image";
import { Building, Plane, Home, ShieldCheck, Star } from 'lucide-react';
import { HeroCarousel } from '@/components/home/HeroCarousel';

export default function Home_Page() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <HeroCarousel />

      {/* Services Overview Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">Our Premium Services</h2>
            <div className="w-24 h-1 bg-[var(--brand-blue)] mx-auto rounded-full"></div>
            <p className="text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto text-lg">Mira Hub Limited offers a comprehensive suite of services tailored to your lifestyle and property needs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Service 1 */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-xl shadow-gray-200/50 dark:shadow-none lg:hover:-translate-y-2 transition-transform duration-300 group border border-gray-100 dark:border-gray-800">
              <div className="w-16 h-16 bg-blue-50 text-[var(--brand-blue)] rounded-2xl flex items-center justify-center mb-6 lg:group-hover:scale-110 lg:group-hover:bg-[var(--brand-blue)] lg:group-hover:text-white transition-all">
                <Building className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Real Estate</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">Expert guidance in buying houses and premium land across choice locations.</p>
              <Link href="/services" className="text-[var(--brand-blue)] font-bold flex items-center gap-2 lg:group-hover:gap-3 transition-all">
                Learn more <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            {/* Service 2 */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-xl shadow-gray-200/50 dark:shadow-none lg:hover:-translate-y-2 transition-transform duration-300 group border border-gray-100 dark:border-gray-800">
              <div className="w-16 h-16 bg-blue-50 text-[var(--brand-blue)] rounded-2xl flex items-center justify-center mb-6 lg:group-hover:scale-110 lg:group-hover:bg-[var(--brand-blue)] lg:group-hover:text-white transition-all">
                <Plane className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Ticketing</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">Hassle-free local and international flight reservations tailored to your schedule.</p>
              <Link href="/services" className="text-[var(--brand-blue)] font-bold flex items-center gap-2 lg:group-hover:gap-3 transition-all">
                Learn more <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            {/* Service 3 */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-xl shadow-gray-200/50 dark:shadow-none lg:hover:-translate-y-2 transition-transform duration-300 group border border-gray-100 dark:border-gray-800">
              <div className="w-16 h-16 bg-blue-50 text-[var(--brand-blue)] rounded-2xl flex items-center justify-center mb-6 lg:group-hover:scale-110 lg:group-hover:bg-[var(--brand-blue)] lg:group-hover:text-white transition-all">
                <Home className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Interior Decor</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">Professional property beautification turning bare spaces into luxury homes.</p>
              <Link href="/services" className="text-[var(--brand-blue)] font-bold flex items-center gap-2 lg:group-hover:gap-3 transition-all">
                Learn more <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            {/* Service 4 */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-xl shadow-gray-200/50 dark:shadow-none lg:hover:-translate-y-2 transition-transform duration-300 group border border-gray-100 dark:border-gray-800">
              <div className="w-16 h-16 bg-blue-50 text-[var(--brand-blue)] rounded-2xl flex items-center justify-center mb-6 lg:group-hover:scale-110 lg:group-hover:bg-[var(--brand-blue)] lg:group-hover:text-white transition-all">
                <Star className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Airbnb Services</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">Top-tier short-let apartments providing the ultimate home-away-from-home experience.</p>
              <Link href="/services" className="text-[var(--brand-blue)] font-bold flex items-center gap-2 lg:group-hover:gap-3 transition-all">
                Learn more <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us & RC Number */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <div className="relative w-full max-w-2xl mx-auto rounded-3xl overflow-hidden shadow-2xl h-[360px] sm:h-[420px] lg:h-[500px]">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-10 flex items-end p-8">
                  <div className="text-white">
                    <div className="flex items-center gap-3 mb-2">
                      <ShieldCheck className="w-8 h-8 text-[var(--brand-accent)]" />
                      <span className="text-2xl font-bold">Verified Business</span>
                    </div>
                    <p className="text-gray-300 font-medium">Mira Hub Limited is fully registered in Nigeria.</p>
                  </div>
                </div>
                {/* Fallback image if user photo is not available immediately */}
                <Image
                  src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=1669&q=80"
                  alt="Professional business portrait"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:w-1/2 space-y-8">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">Why Partner With Us?</h2>
                <div className="w-20 h-1 bg-[var(--brand-brown)] rounded-full"></div>
              </div>

              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                At Mira Hub Limited, we believe in delivering excellence without compromise. Whether you are looking for your dream home, planning your next international trip, or designing a luxurious interior, we handle it all with unparalleled professionalism.
              </p>

              <div className="bg-blue-50 dark:bg-gray-900 border border-blue-100 dark:border-gray-800 rounded-2xl p-6 flex items-center gap-6">
                <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-md flex-shrink-0">
                  <span className="font-bold text-[var(--brand-blue)] text-xl">RC</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">Registration Number</p>
                  <p className="text-3xl font-black text-gray-900 dark:text-gray-100">8659391</p>
                </div>
              </div>

              <ul className="space-y-4">
                {[
                  "Proven track record of successful property acquisitions",
                  "Seamless and swift flight reservation process",
                  "Dedicated and professional customer support 24/7"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 dark:text-gray-300 font-medium">
                    <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0">✓</div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-900 dark:bg-gray-950 text-white border-t border-gray-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
          <div className="w-24 h-1 bg-[var(--brand-accent)] mx-auto rounded-full mb-16"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Chisom O.", text: "Mira Hub made finding my new apartment in Lagos completely stress-free. Highly recommended!", role: "Real Estate Client" },
              { name: "David K.", text: "Booked my flight to the UK through them. The process was smooth and they handled all my inquiries perfectly.", role: "Travel Client" },
              { name: "Amina Y.", text: "The interior decoration they did for my new shop was breathtaking. True professionals.", role: "Interior Decor Client" }
            ].map((t, i) => (
              <div key={i} className="bg-gray-800 p-8 rounded-3xl border border-gray-700 text-left lg:hover:border-[var(--brand-blue)] transition-colors">
                <div className="flex gap-1 text-yellow-400 mb-6">
                  <Star className="fill-current w-5 h-5" />
                  <Star className="fill-current w-5 h-5" />
                  <Star className="fill-current w-5 h-5" />
                  <Star className="fill-current w-5 h-5" />
                  <Star className="fill-current w-5 h-5" />
                </div>
                <p className="text-gray-300 italic mb-8 h-24">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <p className="font-bold text-lg text-white">{t.name}</p>
                  <p className="text-sm text-[var(--brand-accent)]">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
