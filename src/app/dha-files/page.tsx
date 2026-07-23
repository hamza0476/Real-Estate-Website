import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "DHA Files | EHN Property Solutions",
  description: "Buy and sell DHA files — Phase 10, Commercial, Residential, and more. Current rates available.",
};

export const dynamic = "force-dynamic";

const fallbackFiles = [
  { id: 1, title: "DHA Phase 10 — 5 Marla Residential", category: "DHA Phase 10", price: "Rs. 22 Lac", status: "available", description: "5 Marla residential file in DHA Phase 10. Excellent investment opportunity with high returns expected.", createdAt: new Date().toISOString() },
  { id: 2, title: "DHA Phase 10 — 10 Marla Residential", category: "DHA Phase 10", price: "Rs. 45 Lac", status: "available", description: "10 Marla residential file in DHA Phase 10. Prime location with development underway.", createdAt: new Date().toISOString() },
  { id: 3, title: "DHA Phase 10 — 1 Kanal Residential", category: "DHA Phase 10", price: "Rs. 85 Lac", status: "available", description: "1 Kanal residential file in DHA Phase 10. Premium file with strong appreciation potential.", createdAt: new Date().toISOString() },
  { id: 4, title: "DHA Commercial — 4 Marla", category: "DHA Commercial", price: "Rs. 1.20 Crore", status: "available", description: "4 Marla commercial file in DHA. High-value commercial investment with excellent returns.", createdAt: new Date().toISOString() },
  { id: 5, title: "DHA Commercial — 8 Marla", category: "DHA Commercial", price: "Rs. 2.40 Crore", status: "available", description: "8 Marla commercial file in DHA. Prime commercial opportunity in developing sector.", createdAt: new Date().toISOString() },
  { id: 6, title: "DHA Phase 9 — 5 Marla Residential", category: "Residential Files", price: "Rs. 65 Lac", status: "available", description: "5 Marla residential file in DHA Phase 9 Prism. Developed area with possession available.", createdAt: new Date().toISOString() },
  { id: 7, title: "DHA Phase 9 — 10 Marla Residential", category: "Residential Files", price: "Rs. 1.10 Crore", status: "available", description: "10 Marla residential file in DHA Phase 9. Excellent location near main boulevard.", createdAt: new Date().toISOString() },
  { id: 8, title: "DHA Rahbar — 5 Marla", category: "Other DHA Files", price: "Rs. 58 Lac", status: "available", description: "5 Marla file in DHA Rahbar. Affordable option with steady price appreciation.", createdAt: new Date().toISOString() },
];

const categories = ["DHA Phase 10", "DHA Commercial", "Residential Files", "Other DHA Files"];

export default async function DHAFilesPage() {
  let allFiles: typeof fallbackFiles = fallbackFiles;

  const supabase = await createClient();
  const { data: dbFiles } = await supabase
    .from("dha_files")
    .select("id, title, category, price, status, description, createdAt:created_at")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (dbFiles && dbFiles.length > 0) {
    allFiles = dbFiles.map((f) => ({
      ...f,
      price: f.price ?? "Contact for Price",
      status: f.status ?? "available",
      description: f.description ?? "",
    }));
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-green py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white font-heading mb-4">DHA Files</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">Invest in DHA files for high returns. Current rates and availability updated regularly.</p>
          <div className="mt-6 inline-block bg-brand-gold/20 border border-brand-gold/40 rounded-full px-6 py-2">
            <span className="text-brand-gold font-semibold">🟢 Available Now — Updated Prices</span>
          </div>
        </div>
      </section>

      {/* Files by Category */}
      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {categories.map((category) => {
            const categoryFiles = allFiles.filter((f) => f.category === category);
            if (categoryFiles.length === 0) return null;
            return (
              <div key={category} className="mb-16 last:mb-0">
                <h2 className="text-2xl sm:text-3xl font-bold text-brand-green font-heading mb-8 flex items-center gap-3">
                  <span className="w-1.5 h-8 bg-brand-gold rounded-full" />
                  {category}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryFiles.map((file) => (
                    <div key={file.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300">
                      <div className="flex items-start justify-between mb-4">
                        <div className="bg-brand-green/10 text-brand-green px-3 py-1 rounded-full text-xs font-semibold">
                          📄 DHA File
                        </div>
                        <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold capitalize">
                          {file.status}
                        </div>
                      </div>
                      <h3 className="font-bold text-lg text-brand-green mb-2">{file.title}</h3>
                      <p className="text-brand-text-light text-sm mb-4 leading-relaxed">{file.description}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <span className="text-brand-gold font-bold text-lg">{file.price}</span>
                        <a
                          href="https://wa.me/923334818866"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-brand-green hover:bg-brand-green-dark text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200"
                        >
                          Enquire Now
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-green">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading mb-4">Interested in DHA Files?</h2>
          <p className="text-white/80 mb-8">Get the latest rates and expert investment advice from our team.</p>
          <a
            href="https://wa.me/923334818866"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-gold hover:bg-brand-gold-dark text-brand-green-dark px-8 py-3.5 rounded-full font-bold text-lg transition-colors duration-200 inline-block"
          >
            View All Files — WhatsApp Us
          </a>
        </div>
      </section>
    </div>
  );
}
