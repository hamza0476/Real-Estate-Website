import type { Metadata } from "next";
import AppointmentForm from "@/components/AppointmentForm";

export const metadata: Metadata = {
  title: "Book Appointment | EHN Property Solutions",
  description: "Schedule a consultation with our real estate experts. Free property valuation and investment advice.",
};

export default function AppointmentPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-green via-brand-green-dark to-brand-green py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-block bg-brand-gold/20 border border-brand-gold/40 rounded-full px-4 py-1.5 mb-6">
            <span className="text-brand-gold text-sm font-semibold">📅 Free Consultation</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white font-heading mb-4">Book an Appointment</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Schedule a meeting with our property experts for personalized guidance on buying, selling, or investing.
          </p>
        </div>
      </section>

      {/* Appointment Form */}
      <section className="py-20 bg-brand-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="card-3d rounded-2xl p-6">
                <h3 className="font-bold text-brand-green mb-4">What to Expect</h3>
                <ul className="space-y-3 text-sm text-brand-text-light">
                  <li className="flex items-start gap-3">
                    <span className="text-brand-gold shrink-0">✓</span>
                    Free property consultation
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-gold shrink-0">✓</span>
                    Expert market analysis
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-gold shrink-0">✓</span>
                    Investment guidance
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-gold shrink-0">✓</span>
                    Property site visits
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-gold shrink-0">✓</span>
                    No obligation
                  </li>
                </ul>
              </div>

              <div className="card-3d rounded-2xl p-6">
                <h3 className="font-bold text-brand-green mb-4">Office Hours</h3>
                <div className="space-y-2 text-sm text-brand-text-light">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="font-semibold text-brand-green">10:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="font-semibold text-brand-green">11:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-red-500">Closed</span>
                  </div>
                </div>
              </div>

              <div className="card-3d rounded-2xl p-6">
                <h3 className="font-bold text-brand-green mb-4">Contact Directly</h3>
                <div className="space-y-3">
                  <a
                    href="https://wa.me/923334818866"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-brand-text-light hover:text-green-600 transition-fast"
                  >
                    <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">💬</span>
                    +92 333 4818866
                  </a>
                  <a
                    href="tel:+923334818866"
                    className="flex items-center gap-3 text-sm text-brand-text-light hover:text-brand-green transition-fast"
                  >
                    <span className="w-8 h-8 bg-brand-cream rounded-full flex items-center justify-center text-brand-green">📞</span>
                    +92 333 4818866
                  </a>
                  <a
                    href="mailto:elitehorizonnexus@gmail.com"
                    className="flex items-center gap-3 text-sm text-brand-text-light hover:text-brand-green transition-fast"
                  >
                    <span className="w-8 h-8 bg-brand-cream rounded-full flex items-center justify-center text-brand-green">✉️</span>
                    elitehorizonnexus@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="card-3d rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-brand-green font-heading mb-6">Schedule Your Visit</h2>
                <AppointmentForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
