"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import PropertySearch from "./PropertySearch";

type Property = {
  id: number;
  title: string;
  location: string;
  size: string;
  price: string;
  description: string;
  imageUrl: string;
  featured: boolean;
  propertyType: "residential" | "commercial";
  createdAt: string;
};

type PropertiesClientProps = {
  initialProperties: Property[];
};

export default function PropertiesClient({ initialProperties }: PropertiesClientProps) {
  const { t } = useLanguage();
  const [filters, setFilters] = useState({
    city: "",
    area: "",
    priceRange: "",
    size: "",
  });

  // Filter properties based on selected filters
  const filteredProperties = initialProperties.filter((property) => {
    // Area filter
    if (filters.area) {
      const locationLower = property.location.toLowerCase();
      if (filters.area === "dha" && !locationLower.includes("dha")) return false;
      if (filters.area === "bahria" && !locationLower.includes("bahria")) return false;
      if (filters.area === "lakecity" && !locationLower.includes("lake")) return false;
      if (filters.area === "johar" && !locationLower.includes("johar")) return false;
      if (filters.area === "model" && !locationLower.includes("model")) return false;
    }

    // Size filter
    if (filters.size) {
      const sizeLower = property.size.toLowerCase().replace(/\s/g, "");
      if (filters.size === "3marla" && !sizeLower.includes("3marla")) return false;
      if (filters.size === "5marla" && !sizeLower.includes("5marla")) return false;
      if (filters.size === "7marla" && !sizeLower.includes("7marla")) return false;
      if (filters.size === "10marla" && !sizeLower.includes("10marla")) return false;
      if (filters.size === "1kanal" && !sizeLower.includes("1kanal") && !sizeLower.includes("kanal")) return false;
      if (filters.size === "2kanal" && !sizeLower.includes("2kanal")) return false;
    }

    // Price filter (simplified)
    if (filters.priceRange) {
      const priceText = property.price.toLowerCase();
      if (filters.priceRange === "0-50" && !priceText.includes("lac")) return false;
      if (filters.priceRange === "500+" && !priceText.includes("crore")) return false;
    }

    return true;
  });

  return (
    <>
      <PropertySearch filters={filters} onFilterChange={setFilters} />

      {filteredProperties.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🏠</div>
          <h3 className="text-xl font-bold text-brand-green mb-2">No Properties Found</h3>
          <p className="text-brand-text-light mb-6">Try adjusting your filters or contact us for personalized listings.</p>
          <a
            href="https://wa.me/923334818866"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 glass-whatsapp text-white px-6 py-3 rounded-full font-semibold transition-fast btn-3d shadow-3d"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Ask on WhatsApp
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <div key={property.id} className="card-3d rounded-2xl overflow-hidden group">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={property.imageUrl}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                  loading="lazy"
                />
                {property.featured && (
                  <div className="absolute top-3 left-3 glass-gold text-brand-green-dark px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    ⭐ {t("featured")}
                  </div>
                )}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-brand-green px-3 py-1 rounded-full text-xs font-semibold capitalize shadow-lg">
                  {property.propertyType}
                </div>
                <div className="absolute bottom-3 right-3 glass-dark text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  {property.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-brand-green mb-2 group-hover:text-brand-gold transition-fast line-clamp-1">{property.title}</h3>
                <div className="flex flex-wrap items-center gap-3 text-sm text-brand-text-light mb-3">
                  <span className="flex items-center gap-1">📍 {property.location}</span>
                  <span className="flex items-center gap-1">📐 {property.size}</span>
                </div>
                <p className="text-brand-text-light text-sm mb-5 leading-relaxed line-clamp-2">{property.description}</p>
                <a
                  href="https://wa.me/923334818866"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block text-center glass-whatsapp text-white py-2.5 rounded-xl font-semibold transition-fast btn-3d shadow-3d"
                >
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    {t("enquireNow")}
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CTA */}
      <div className="mt-16 text-center">
        <div className="card-3d rounded-2xl p-10 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-brand-green mb-3">Can&apos;t Find What You&apos;re Looking For?</h2>
          <p className="text-brand-text-light mb-6">Contact us and we&apos;ll find the perfect property for you.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="glass-gold text-brand-green-dark px-8 py-3 rounded-full font-bold transition-fast btn-3d shadow-3d">
              📞 {t("contactUs")}
            </Link>
            <a href="https://wa.me/923334818866" target="_blank" rel="noopener noreferrer" className="glass-whatsapp text-white px-8 py-3 rounded-full font-bold transition-fast btn-3d shadow-3d flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              {t("whatsAppNow")}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
