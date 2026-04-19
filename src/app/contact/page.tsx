"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Loader2 } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "Real Estate",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const { firstName, lastName, email, phone, subject, message } = formData;
    const fullName = `${firstName} ${lastName}`.trim();

    // Save to database
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName,
          email,
          phone,
          subject,
          message,
        }),
      });

      if (res.ok) {
        setSubmitMessage("Message saved successfully!");

        // Still send to WhatsApp
        const textData = `*New Contact Inquiry*\n\n*Name:* ${fullName}\n*Email:* ${email}\n*Phone:* ${phone}\n*Interest:* ${subject}\n\n*Message:*\n${message}`;
        const whatsappNumber = "2349162378030";
        const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(textData)}`;
        window.open(waUrl, "_blank");

        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          subject: "Real Estate",
          message: "",
        });

        setTimeout(() => setSubmitMessage(""), 3000);
      } else {
        setSubmitMessage("Failed to save message. Please try again.");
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
    <div className="flex flex-col w-full min-h-screen pt-20">
      <section className="bg-gray-900 text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Ready to find your dream property or book your next flight?
            Let&apos;s talk.
          </p>
        </div>
      </section>

      <section className="py-24 relative">
        <div className="container mx-auto px-4 relative z-10 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Contact Info Panel */}
            <div className="lg:w-1/3 space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                  Get In Touch
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Reach out to Mira Hub Limited via any of the channels below.
                </p>
              </div>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-blue-50 dark:bg-gray-900 text-[var(--brand-blue)] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">
                      Call Us
                    </p>
                    <a
                      href="tel:+2348030719628"
                      className="block text-xl font-bold text-gray-900 dark:text-gray-100 hover:text-[var(--brand-blue)] dark:hover:text-[var(--brand-accent)] transition-colors"
                    >
                      +234 803 071 9628
                    </a>
                    <a
                      href="tel:+2349012934533"
                      className="block text-xl font-bold text-gray-900 dark:text-gray-100 hover:text-[var(--brand-blue)] dark:hover:text-[var(--brand-accent)] transition-colors"
                    >
                      +234 901 293 4533
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-blue-50 dark:bg-gray-900 text-[var(--brand-blue)] rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">
                      Email Us
                    </p>
                    <a
                      href="mailto:mirahublimited@gmail.com"
                      className="block text-xl font-bold text-gray-900 dark:text-gray-100 hover:text-[var(--brand-blue)] dark:hover:text-[var(--brand-accent)] transition-colors break-all"
                    >
                      mirahublimited@gmail.com
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-blue-50 dark:bg-gray-900 text-[var(--brand-blue)] rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">
                      Our Location
                    </p>
                    <p className="text-xl font-bold text-gray-900 dark:text-gray-100">
                      Available Nationwide
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:w-2/3 bg-gray-50 dark:bg-gray-900 rounded-[2rem] p-8 md:p-12 border border-gray-100 dark:border-gray-800 shadow-2xl shadow-gray-200/50 dark:shadow-none">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-8">
                Send us a message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="firstName"
                      className="font-medium text-gray-700 dark:text-gray-300"
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)] focus:border-transparent transition-all"
                      placeholder="John"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="lastName"
                      className="font-medium text-gray-700 dark:text-gray-300"
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)] focus:border-transparent transition-all"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="font-medium text-gray-700 dark:text-gray-300"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)] focus:border-transparent transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="phone"
                      className="font-medium text-gray-700 dark:text-gray-300"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)] focus:border-transparent transition-all"
                      placeholder="+234..."
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="subject"
                    className="font-medium text-gray-700 dark:text-gray-300"
                  >
                    What service are you interested in?
                  </label>
                  <select
                    id="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)] focus:border-transparent transition-all"
                  >
                    <option>Real Estate</option>
                    <option>Ticketing / Flight Reservation</option>
                    <option>Interior Decoration</option>
                    <option>Airbnb Services</option>
                    <option>Other / General Inquiry</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="font-medium text-gray-700 dark:text-gray-300"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[var(--brand-blue)] focus:border-transparent transition-all"
                    placeholder="How can we help you today?"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[var(--brand-blue)] text-white font-bold text-lg px-8 py-4 rounded-xl hover:bg-[var(--brand-accent)] disabled:bg-gray-400 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-500/30 transform hover:-translate-y-1 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
                {submitMessage && (
                  <p
                    className={`text-center font-medium ${submitMessage.includes("successfully") ? "text-green-600" : "text-red-600"}`}
                  >
                    {submitMessage}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
