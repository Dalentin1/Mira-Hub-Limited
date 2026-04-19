"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Plane,
  Calendar,
  Users,
  MapPin,
  CheckCircle2,
  Loader2,
} from "lucide-react";

export default function TicketingPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    flyingFrom: "",
    flyingTo: "",
    departureDate: "",
    returnDate: "",
    passengers: "1 Adult",
    flightClass: "Economy",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const {
      name,
      email,
      phone,
      flyingFrom,
      flyingTo,
      departureDate,
      returnDate,
      passengers,
      flightClass,
    } = formData;

    // Save to database
    try {
      const res = await fetch("/api/ticketing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          ticket_type: returnDate ? "Round Trip" : "One Way",
          subject: `${flyingFrom} → ${flyingTo}`,
          description: `Departure: ${departureDate}\nReturn: ${returnDate || "One Way"}\nPassengers: ${passengers}\nClass: ${flightClass}`,
        }),
      });

      if (res.ok) {
        setSubmitMessage("Request saved successfully!");

        // Still send to WhatsApp
        const textData = `*Flight Booking Request*\n\n*Name:* ${name}\n*Email:* ${email}\n*Phone:* ${phone}\n\n*From:* ${flyingFrom}\n*To:* ${flyingTo}\n*Departure:* ${departureDate}\n*Return:* ${returnDate || "One Way"}\n*Passengers:* ${passengers}\n*Class:* ${flightClass}`;
        const whatsappNumber = "2349162378030";
        const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(textData)}`;
        window.open(waUrl, "_blank");

        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          flyingFrom: "",
          flyingTo: "",
          departureDate: "",
          returnDate: "",
          passengers: "1 Adult",
          flightClass: "Economy",
        });

        setTimeout(() => setSubmitMessage(""), 3000);
      } else {
        setSubmitMessage("Failed to save request. Please try again.");
        setTimeout(() => setSubmitMessage(""), 3000);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitMessage("An error occurred. Please try again.");
      setTimeout(() => setSubmitMessage(""), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen pb-24 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] w-full">
        <Image
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1920&q=80"
          alt="Airplane in the sky"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-gray-900/90 to-gray-900/40"></div>

        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl text-white">
              <div className="inline-block bg-[var(--brand-accent)] px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6 animate-fade-in-up">
                Premium Flight Reservations
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-md animate-fade-in-up delay-100">
                Fly Seamlessly, Anywhere.
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-8 animate-fade-in-up delay-200">
                Mira Hub provides the easiest, fastest, and most reliable flight
                ticketing services in Nigeria. Let us handle your itinerary.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 mt-12 md:-mt-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form Card */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-900 p-8 md:p-12 rounded-[2rem] shadow-2xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">
              Request a Flight Route
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-4 border-b border-gray-200 dark:border-gray-800">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)] focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)] focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+234..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Flight Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[var(--brand-blue)]" /> Flying
                    From
                  </label>
                  <input
                    type="text"
                    name="flyingFrom"
                    value={formData.flyingFrom}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Lagos (LOS)"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)] focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[var(--brand-blue)]" /> Flying To
                  </label>
                  <input
                    type="text"
                    name="flyingTo"
                    value={formData.flyingTo}
                    onChange={handleChange}
                    required
                    placeholder="e.g. London (LHR)"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[var(--brand-blue)]" />{" "}
                    Departure Date
                  </label>
                  <input
                    type="date"
                    name="departureDate"
                    value={formData.departureDate}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)] focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[var(--brand-blue)]" /> Return
                    Date (Optional)
                  </label>
                  <input
                    type="date"
                    name="returnDate"
                    value={formData.returnDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <Users className="w-4 h-4 text-[var(--brand-blue)]" /> Passengers
                  </label>
                  <select
                    name="passengers"
                    value={formData.passengers}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)] focus:border-transparent transition-all"
                  >
                    <option>1 Adult</option>
                    <option>2 Adults</option>
                    <option>More than 2</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                    Class
                  </label>
                  <select
                    name="flightClass"
                    value={formData.flightClass}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)] focus:border-transparent transition-all"
                  >
                    <option>Economy</option>
                    <option>Business</option>
                    <option>First Class</option>
                  </select>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gray-900 text-white font-bold text-lg px-8 py-4 rounded-xl hover:bg-[var(--brand-blue)] disabled:bg-gray-600 disabled:cursor-not-allowed transition-all shadow-lg shadow-gray-900/20 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Plane className="w-5 h-5" /> Submit Request to Agent
                    </>
                  )}
                </button>
                {submitMessage && (
                  <p
                    className={`text-center font-medium mt-3 ${submitMessage.includes("successfully") ? "text-green-600" : "text-red-600"}`}
                  >
                    {submitMessage}
                  </p>
                )}
                <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
                  A Mira Hub ticketing agent will contact you shortly with the
                  best available routes and pricing.
                </p>
              </div>
            </form>
          </div>

          {/* Right Column (Info) */}
          <div className="space-y-8 mt-12 md:mt-0">
            <div className="bg-[var(--brand-blue)] text-white p-8 rounded-4xl shadow-xl">
              <h3 className="text-2xl font-bold mb-6">Why Book With Us?</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 shrink-0 text-blue-200" />
                  <span className="font-medium">
                    24/7 Premium Support for all your travel needs.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 shrink-0 text-blue-200" />
                  <span className="font-medium">
                    Highly competitive rates on local and international flights.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 shrink-0 text-blue-200" />
                  <span className="font-medium">
                    Instant ticket issuance upon confirmation.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 shrink-0 text-blue-200" />
                  <span className="font-medium">
                    Group bookings and corporate travel management.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-900 p-8 rounded-4xl border border-gray-100 dark:border-gray-800 shadow-sm text-center">
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                Need immediate assistance?
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Call our ticketing department directly.
              </p>
              <a
                href="tel:+2348030719628"
                className="inline-block bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-bold px-6 py-3 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                +234 803 071 9628
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
