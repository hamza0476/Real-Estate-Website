"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import QRCodeWidget from "./QRCodeWidget";
import Logo from "./Logo";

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
              <Logo size="small" />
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
              <a
                href="https://www.facebook.com/profile.php?id=61591953155721&mibextid=wwXIfr&rdid=OGrF0LF3og2zHnPt&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1LwAL6TkHL%2F%3Fmibextid%3DwwXIfr#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 bg-white/10 hover:bg-blue-600 rounded-full flex items-center justify-center text-sm transition-fast border border-white/10"
              >
                f
              </a>
            </div>
            <Link href="/appointment" className="btn-gold text-brand-green-dark px-6 py-2.5 rounded-full font-semibold text-sm">
              {t("bookAppointment")}
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <p className="text-white/50 text-xs text-center">
            {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
