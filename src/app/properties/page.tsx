import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import PropertiesClient from "@/components/PropertiesClient";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Properties | EHN Property Solutions",
  description: "Browse verified properties for sale, purchase and rent in DHA, Bahria Town, Lake City and other premium locations in Lahore.",
};

export const dynamic = "force-dynamic";

const areas = [
  "Valencia Town",
  "Wapda Town",
  "Tariq Garden",
  "NFC",
  "Johar Town",
  "UET",
  "Audit and Accounts",
  "Muhafiz Town",
  "Nasheman Iqbal",
  "Engineer Town",
  "DHA Rahbar",
];

export default async function PropertiesPage() {
  let allProperties: {
    id: number; title: string; location: string; size: string; price: string;
    description: string; imageUrl: string; featured: boolean;
    propertyType: "residential" | "commercial"; createdAt: string;
  }[] = [];

  try {
    const supabase = await createClient();
    const { data: dbProperties } = await supabase
      .from("properties")
      .select("id, title, location, size, price, description, imageUrl:image_url, featured, propertyType:property_type, createdAt:created_at")
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (dbProperties && dbProperties.length > 0) {
      allProperties = dbProperties.map((p) => ({
        ...p,
        featured: p.featured ?? false,
        propertyType: p.propertyType as "residential" | "commercial",
      }));
    }
  } catch {
    // Database may not be available
  }

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-[420px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-green-dark via-brand-green to-emerald-700" />
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-20 left-20 w-80 h-80 bg-brand-gold rounded-full blur-[120px]" />
          <div className="absolute bottom-10 right-20 w-64 h-64 bg-white rounded-full blur-[100px]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8">
            <span className="w-2 h-2 bg-brand-gold rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium">Verified Properties</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white font-heading mb-6 leading-tight">
            Our Properties
          </h1>
          <p className="text-white/80 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
            Browse verified properties for sale, purchase and rent across Lahore&apos;s premium locations
          </p>
        </div>
      </section>

      {/* Areas We Serve */}
      <section className="relative -mt-10 z-20 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl shadow-3d p-8 sm:p-10">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left - Areas */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-brand-green/10 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-brand-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-brand-green font-heading">Areas We Serve</h2>
                  <p className="text-brand-text-light text-sm">Properties available across Lahore</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                {areas.map((area) => (
                  <span key={area} className="bg-brand-green/5 border border-brand-green/15 text-brand-green px-4 py-2 rounded-full text-sm font-medium hover:bg-brand-green hover:text-white transition-all duration-200 cursor-default">
                    📍 {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Right - Services */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-brand-gold/10 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-brand-green font-heading">Our Services</h2>
                  <p className="text-brand-text-light text-sm">What we do for you</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                {[
                  { icon: "🏡", label: "Sell Property", color: "bg-blue-50 text-blue-700 border-blue-100" },
                  { icon: "🔑", label: "Purchase Property", color: "bg-emerald-50 text-emerald-700 border-emerald-100" },
                  { icon: "🏢", label: "Rent Property", color: "bg-violet-50 text-violet-700 border-violet-100" },
                  { icon: "🏗️", label: "Construction", color: "bg-amber-50 text-amber-700 border-amber-100" },
                ].map((service) => (
                  <div key={service.label} className={`${service.color} border rounded-xl p-4 text-center hover:scale-105 transition-transform duration-200`}>
                    <div className="text-2xl mb-1">{service.icon}</div>
                    <div className="text-sm font-semibold">{service.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid with Search */}
      <section className="py-16 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <PropertiesClient initialProperties={allProperties} />
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-green-dark via-brand-green to-emerald-700" />
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-10 right-10 w-80 h-80 bg-brand-gold rounded-full blur-[120px]" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-heading mb-4">Can&apos;t Find What You&apos;re Looking For?</h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Contact us and we&apos;ll find the perfect property for you in any area of Lahore.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="glass-whatsapp text-white px-8 py-4 rounded-full font-bold text-lg inline-flex items-center gap-2 btn-3d shadow-3d">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
