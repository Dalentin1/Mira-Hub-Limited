import { Building, Plane, Home, Star } from 'lucide-react';
import Link from 'next/link';

export default function ServicesPage() {
    const services = [
        {
            id: "real-estate",
            icon: <Building className="w-12 h-12" />,
            title: "Real Estate Acquisition",
            description: "We simplify the process of buying houses and land in choice locations. Our experts verify all properties to ensure you get the best value without the hassle of a rigorous hunt.",
            color: "blue"
        },
        {
            id: "ticketing",
            icon: <Plane className="w-12 h-12" />,
            title: "Ticketing & Flights",
            description: "Whether you are flying for business or leisure, we handle your local and international flight reservations. Get the best rates and seamless boarding experiences.",
            color: "brown"
        },
        {
            id: "interior",
            icon: <Home className="w-12 h-12" />,
            title: "Interior Decoration",
            description: "Transform your bare properties into luxurious living spaces. We provide professional interior design and beautification services tailored to your aesthetic preferences.",
            color: "accent"
        },
        {
            id: "airbnb",
            icon: <Star className="w-12 h-12" />,
            title: "Premium Airbnb Services",
            description: "Looking for a home away from home? We rent out and manage top-tier short-let apartments equipped with all the modern amenities you need for a comfortable stay.",
            color: "blue"
        }
    ];

    return (
        <div className="flex flex-col w-full min-h-screen pt-20 pb-24 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
            <section className="bg-[var(--brand-blue)] text-white py-24 mb-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                        Everything you need to live, travel, and thrive luxuriously.
                    </p>
                </div>
            </section>

            <section className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {services.map((service) => (
                        <div key={service.id} id={service.id} className="bg-white dark:bg-gray-900 rounded-[2rem] p-10 shadow-xl shadow-gray-200 dark:shadow-none border border-gray-100 dark:border-gray-800 flex flex-col items-start hover:-translate-y-2 transition-transform duration-300">
                            <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-8 ${service.color === 'blue' ? 'bg-blue-50 text-[var(--brand-blue)]' :
                                service.color === 'brown' ? 'bg-stone-50 text-[var(--brand-brown)]' :
                                    'bg-cyan-50 text-[var(--brand-accent)]'
                                }`}>
                                {service.icon}
                            </div>

                            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">{service.title}</h2>
                            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8 flex-grow">
                                {service.description}
                            </p>

                            <Link href={`/${service.id}`} className={`font-bold flex items-center gap-2 px-6 py-3 rounded-full transition-all w-full text-center justify-center ${service.color === 'blue' ? 'bg-blue-50 text-[var(--brand-blue)] hover:bg-[var(--brand-blue)] hover:text-white' :
                                service.color === 'brown' ? 'bg-stone-50 text-[var(--brand-brown)] hover:bg-[var(--brand-brown)] hover:text-white' :
                                    'bg-cyan-50 text-[var(--brand-accent)] hover:bg-[var(--brand-accent)] hover:text-white'
                                }`}>
                                Inquire Now <span aria-hidden="true">&rarr;</span>
                            </Link>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
