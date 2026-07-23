"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import QRCodeWidget from "./QRCodeWidget";

const quickLinks = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/properties", key: "properties" },
  { href: "/contact", key: "contact" },
];

const serviceLinks = [
  { href: "/services", key: "buyProperty" },
  { href: "/services", key: "sellProperty" },
  { href: "/services", key: "rentProperty" },
  { href: "/construction", key: "construction" },
  { href: "/services", key: "legalAdvisory" },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="surface-green text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-brand-gold rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl font-heading">EHN</span>
              </div>
              <div>
                <div className="font-bold text-base leading-tight">{t("companyName")}</div>
                <div className="text-brand-gold-light text-sm">{t("propertySolutions")}</div>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              {t("tagline")}
            </p>
            <p className="text-brand-gold text-sm font-semibold mb-4">
              {t("buy")} | {t("sell")} | {t("rent")} | {t("construction")} | {t("legalAdvisory")}
            </p>
            {/* SSL Badge */}
            <div className="flex items-center gap-2 text-green-400 text-sm bg-white/10 px-3 py-2 rounded-lg inline-flex">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              <span>{t("secureConnection")} • SSL Encrypted</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-brand-gold font-bold text-lg mb-4">{t("quickLinks")}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <Link href={link.href} className="text-white/70 hover:text-brand-gold transition-fast text-sm flex items-center gap-1">
                    <span className="text-brand-gold/50">›</span> {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-brand-gold font-bold text-lg mb-4">{t("ourServices")}</h3>
            <ul className="space-y-2">
              {serviceLinks.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-white/70 hover:text-brand-gold transition-fast text-sm flex items-center gap-1">
                    <span className="text-brand-gold/50">›</span> {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & QR */}
          <div>
            <h3 className="text-brand-gold font-bold text-lg mb-4">{t("contact")}</h3>
            <div className="space-y-3 text-sm text-white/70 mb-4">
              <a href="tel:+923334818866" className="flex items-start gap-2 hover:text-brand-gold transition-fast">
                <span className="text-brand-gold mt-0.5">📞</span>
                +92 333 4818866
              </a>
              <a href="https://wa.me/923334818866" target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-green-400 transition-fast">
                <span className="text-green-400 mt-0.5">💬</span>
                WhatsApp
              </a>
              <a href="mailto:elitehorizonnexus@gmail.com" className="flex items-start gap-2 hover:text-brand-gold transition-fast">
                <span className="text-brand-gold mt-0.5">✉️</span>
                elitehorizonnexus@gmail.com
              </a>
              <p className="flex items-start gap-2">
                <span className="text-brand-gold mt-0.5">📍</span>
                DHA Phase 5, Lahore, Pakistan
              </p>
            </div>
            {/* QR Code */}
            <QRCodeWidget />
          </div>
        </div>

        {/* Social Icons */}
        <div className="mt-10 pt-8 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex gap-3">
              {[
                { label: "Facebook", icon: "f", color: "hover:bg-blue-600" },
                { label: "Instagram", icon: "📷", color: "hover:bg-pink-600" },
                { label: "TikTok", icon: "🎵", color: "hover:bg-gray-800" },
                { label: "LinkedIn", icon: "in", color: "hover:bg-blue-700" },
                { label: "YouTube", icon: "▶", color: "hover:bg-red-600" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className={`w-10 h-10 bg-white/10 ${social.color} rounded-full flex items-center justify-center text-sm transition-fast border border-white/10`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <Link href="/appointment" className="btn-gold text-brand-green-dark px-6 py-2.5 rounded-full font-semibold text-sm">
              {t("bookAppointment")}
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/50 text-xs text-center sm:text-left">
            {t("copyright")}
          </p>
          <p className="text-white/50 text-xs flex items-center gap-1">
            <span className="text-green-400">🔒</span> Secured with SSL
          </p>
        </div>
      </div>
    </footer>
  );
}
