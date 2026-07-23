import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us | EHN Property Solutions",
  description: "Get in touch with Elite Horizon Nexus Property Solutions. Call, WhatsApp, email, or visit our office in Lahore.",
};

const contactInfo = [
  { icon: "📞", label: "Phone", value: "+92 333 4818866", href: "tel:+923334818866" },
  { icon: "💬", label: "WhatsApp", value: "+92 333 4818866", href: "https://wa.me/923334818866" },
  { icon: "✉️", label: "Email", value: "elitehorizonnexus@gmail.com", href: "mailto:elitehorizonnexus@gmail.com" },
  { icon: "📍", label: "Office", value: "DHA Phase 5, Main Boulevard, Lahore, Pakistan", href: "#map" },
];

export default function ContactPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-green via-brand-green-dark to-brand-green py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white font-heading mb-4">Contact Us</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">We&apos;d love to hear from you. Reach out to us through any channel.</p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info) => (
              <a
                key={info.label}
                href={info.href}
                target={info.href.startsWith("http") ? "_blank" : undefined}
                rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="card-3d rounded-2xl p-6 text-center group hover:shadow-3d-hover transition-all duration-200"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-fast">{info.icon}</div>
                <h3 className="font-bold text-brand-green mb-1 group-hover:text-brand-gold transition-fast">{info.label}</h3>
                <p className="text-brand-text-light text-sm">{info.value}</p>
              </a>
            ))}
          </div>

          {/* Form & Map */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-brand-green font-heading mb-6">Send Us a Message</h2>
              <div className="card-3d rounded-2xl p-8">
                <ContactForm />
              </div>
            </div>

            {/* Map & Info */}
            <div id="map">
              <h2 className="text-2xl font-bold text-brand-green font-heading mb-6">Find Our Office</h2>
              <div className="card-3d rounded-2xl overflow-hidden h-[350px] mb-6">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.5!2d74.3587!3d31.4697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDI4JzEwLjkiTiA3NMKwMjEnMzEuMyJF!5e0!3m2!1sen!2spk!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="EHN Office Location"
                />
              </div>
              
              <div className="card-3d rounded-2xl p-6 space-y-4">
                <div>
                  <h3 className="font-bold text-brand-green mb-2">Office Hours</h3>
                  <div className="space-y-1 text-sm text-brand-text-light">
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
                
                <div className="pt-4 border-t border-gray-100 flex flex-wrap gap-3">
                  <a
                    href="https://wa.me/923334818866"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 glass-whatsapp text-white py-3 rounded-xl font-semibold text-center transition-fast btn-3d shadow-3d flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    WhatsApp
                  </a>
                  <Link
                    href="/appointment"
                    className="flex-1 glass-gold text-brand-green-dark py-3 rounded-xl font-semibold text-center transition-fast btn-3d shadow-3d"
                  >
                    📅 Book Visit
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
