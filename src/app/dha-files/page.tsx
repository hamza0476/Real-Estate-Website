import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "DHA Files | EHN Property Solutions",
  description: "Buy and sell DHA files — Residential and Commercial. Available at investor rates. Contact us for current rates.",
};

export const dynamic = "force-dynamic";

const fallbackFiles = [
  { id: 1, title: "5 Marla Residential", size: "5 Marla", category: "Residential", status: "available", description: "Prime residential file in DHA. Excellent investment opportunity with high returns expected. Possession available in developing phases.", phase: "Phase 10" },
  { id: 2, title: "10 Marla Residential", size: "10 Marla", category: "Residential", status: "available", description: "Spacious 10 Marla residential file in DHA. Prime location with development underway and strong appreciation potential.", phase: "Phase 10" },
  { id: 3, title: "1 Kanal Residential", size: "1 Kanal", category: "Residential", status: "available", description: "Premium 1 Kanal residential file in DHA. High-end investment with excellent location and future growth.", phase: "Phase 10" },
  { id: 4, title: "2 Kanal Residential", size: "2 Kanal", category: "Residential", status: "available", description: "Grand 2 Kanal residential file in DHA. Ultra-premium investment for serious investors seeking maximum returns.", phase: "Phase 10" },
  { id: 5, title: "4 Marla Commercial", size: "4 Marla", category: "Commercial", status: "available", description: "High-value commercial file in DHA. Prime commercial opportunity with excellent rental income potential.", phase: "Phase 10" },
  { id: 6, title: "8 Marla Commercial", size: "8 Marla", category: "Commercial", status: "available", description: "Premium 8 Marla commercial file in DHA. Prime commercial plot in developing sector with maximum visibility.", phase: "Phase 10" },
];

export default async function DHAFilesPage() {
  let allFiles: typeof fallbackFiles = fallbackFiles;

  try {
    const supabase = await createClient();
    const { data: dbFiles } = await supabase
      .from("dha_files")
      .select("id, title, category, price, status, description, createdAt:created_at")
      .eq("is_active", true)
      .order("created_at", { ascending: false });

    if (dbFiles && dbFiles.length > 0) {
      allFiles = dbFiles.map((f) => ({
        id: f.id,
        title: f.title,
        size: f.title,
        category: f.category?.includes("ommercial") ? "Commercial" : "Residential",
        status: f.status ?? "available",
        description: f.description ?? "",
        phase: "",
      }));
    }
  } catch {
    // Database may not be available — use fallback data
  }

  const residentialFiles = allFiles.filter((f) => f.category === "Residential");
  const commercialFiles = allFiles.filter((f) => f.category === "Commercial");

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
          <div className="inline-flex items-center gap-2 bg-brand-gold/20 border border-brand-gold/30 rounded-full px-5 py-2 mb-8">
            <span className="w-2 h-2 bg-brand-gold rounded-full animate-pulse" />
            <span className="text-brand-gold-light text-sm font-semibold">Investor Rates Available</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white font-heading mb-6 leading-tight">
            DHA Files
          </h1>
          <p className="text-white/80 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed mb-8">
            Invest in DHA files for high returns. Available at exclusive investor rates — residential and commercial options.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-whatsapp text-white px-8 py-4 rounded-full font-bold text-base inline-flex items-center gap-2 btn-3d shadow-3d"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Get Current Rates
            </a>
            <a
              href={`tel:${SITE.phoneRaw}`}
              className="glass-gold text-brand-green-dark px-8 py-4 rounded-full font-bold text-base inline-flex items-center gap-2 btn-3d shadow-3d"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              Call Now
            </a>
          </div>
        </div>
      </section>

      {/* Investor Rate Banner */}
      <section className="relative -mt-8 z-20 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-brand-gold to-amber-500 rounded-2xl shadow-3d p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg">Available at Investor Rates</h3>
              <p className="text-white/80 text-sm">Special pricing for serious investors — contact us for current rates</p>
            </div>
          </div>
          <a
            href={`https://wa.me/${SITE.whatsapp}?text=Hi, I'm interested in DHA files at investor rates.`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-brand-green-dark px-6 py-3 rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors btn-3d shadow-3d inline-flex items-center gap-2 whitespace-nowrap"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Ask for Rates
          </a>
        </div>
      </section>

      {/* Residential Files */}
      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-14 h-14 bg-brand-green rounded-2xl flex items-center justify-center shadow-lg">
              <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
              </svg>
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-brand-green font-heading">Residential Files</h2>
              <p className="text-brand-text-light mt-1">Premium residential plots in DHA — perfect for building your dream home</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {residentialFiles.map((file) => (
              <div key={file.id} className="card-3d rounded-2xl overflow-hidden group">
                <div className="p-8">
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center group-hover:bg-brand-green group-hover:text-white transition-all duration-300">
                        <svg className="w-6 h-6 text-brand-green group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-bold text-xl text-brand-green font-heading">{file.size}</h3>
                        <span className="text-brand-text-light text-sm">Residential Plot</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {file.phase && (
                        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">{file.phase}</span>
                      )}
                      <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-semibold capitalize">
                        ✓ {file.status}
                      </span>
                    </div>
                  </div>

                  <p className="text-brand-text-light text-sm leading-relaxed mb-6">{file.description}</p>

                  <div className="flex items-center gap-3 mb-6">
                    <span className="inline-flex items-center gap-1.5 bg-brand-gold/10 text-brand-gold-dark px-4 py-2 rounded-full text-sm font-semibold">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Investor Rate
                    </span>
                  </div>

                  <a
                    href={`https://wa.me/${SITE.whatsapp}?text=Hi, I'm interested in DHA ${file.size} Residential file. Please share current rates.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full block text-center bg-brand-green hover:bg-brand-green-dark text-white py-3 rounded-xl font-semibold text-sm transition-all btn-3d shadow-3d"
                  >
                    Enquire Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial Files */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
              <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
              </svg>
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-brand-green font-heading">Commercial Files</h2>
              <p className="text-brand-text-light mt-1">High-value commercial plots with maximum rental income potential</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {commercialFiles.map((file) => (
              <div key={file.id} className="card-3d rounded-2xl overflow-hidden group border-2 border-amber-100 hover:border-amber-300">
                <div className="p-8">
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-all duration-300">
                        <svg className="w-6 h-6 text-amber-600 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-bold text-xl text-brand-green font-heading">{file.size}</h3>
                        <span className="text-brand-text-light text-sm">Commercial Plot</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {file.phase && (
                        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">{file.phase}</span>
                      )}
                      <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-semibold capitalize">
                        ✓ {file.status}
                      </span>
                    </div>
                  </div>

                  <p className="text-brand-text-light text-sm leading-relaxed mb-6">{file.description}</p>

                  <div className="flex items-center gap-3 mb-6">
                    <span className="inline-flex items-center gap-1.5 bg-brand-gold/10 text-brand-gold-dark px-4 py-2 rounded-full text-sm font-semibold">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Investor Rate
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 px-4 py-2 rounded-full text-sm font-semibold">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                      </svg>
                      High Returns
                    </span>
                  </div>

                  <a
                    href={`https://wa.me/${SITE.whatsapp}?text=Hi, I'm interested in DHA ${file.size} Commercial file. Please share current rates.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full block text-center bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white py-3 rounded-xl font-semibold text-sm transition-all btn-3d shadow-3d"
                  >
                    Enquire Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Invest in DHA Files */}
      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-green font-heading mb-4">Why Invest in DHA Files?</h2>
            <p className="text-brand-text-light max-w-2xl mx-auto">DHA files offer some of the best investment opportunities in Pakistan&apos;s real estate market</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "📈", title: "High Appreciation", desc: "Consistent price growth year over year with strong market demand." },
              { icon: "🏗️", title: "Developing Area", desc: "Active development and infrastructure projects driving value up." },
              { icon: "🔒", title: "Secure Investment", desc: "DHA's reputation ensures safety and legal clarity for all transactions." },
              { icon: "💰", title: "Investor Rates", desc: "Special pricing available for bulk and serious investors." },
            ].map((item) => (
              <div key={item.title} className="card-3d rounded-2xl p-7 text-center group">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-brand-green mb-2 font-heading">{item.title}</h3>
                <p className="text-brand-text-light text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-green-dark via-brand-green to-emerald-700" />
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-10 right-10 w-80 h-80 bg-brand-gold rounded-full blur-[120px]" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-white rounded-full blur-[100px]" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-heading mb-4">Interested in DHA Files?</h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Get the latest rates and expert investment advice from our team. Available at exclusive investor rates.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-whatsapp text-white px-8 py-4 rounded-full font-bold text-lg inline-flex items-center gap-2 btn-3d shadow-3d"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
            <a
              href={`tel:${SITE.phoneRaw}`}
              className="glass-gold text-brand-green-dark px-8 py-4 rounded-full font-bold text-lg inline-flex items-center gap-2 btn-3d shadow-3d"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
