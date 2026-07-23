import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery | EHN Property Solutions",
  description: "Browse our gallery of houses, plots, construction projects, and interior designs.",
};

const galleryItems = [
  { src: "https://images.pexels.com/photos/7031600/pexels-photo-7031600.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", alt: "Modern villa with landscaped garden", category: "Houses" },
  { src: "https://images.pexels.com/photos/7031594/pexels-photo-7031594.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", alt: "Premium residence in Bahria Town", category: "Houses" },
  { src: "https://images.pexels.com/photos/7031581/pexels-photo-7031581.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", alt: "Grand estate exterior", category: "Houses" },
  { src: "https://images.pexels.com/photos/7031598/pexels-photo-7031598.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", alt: "Luxury villa landscape view", category: "Houses" },
  { src: "https://images.pexels.com/photos/7031602/pexels-photo-7031602.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", alt: "Modern residential community", category: "Plots" },
  { src: "https://images.pexels.com/photos/31197870/pexels-photo-31197870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", alt: "Construction steel framework", category: "Construction" },
  { src: "https://images.pexels.com/photos/37031068/pexels-photo-37031068.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", alt: "Building under construction", category: "Construction" },
  { src: "https://images.pexels.com/photos/4170184/pexels-photo-4170184.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", alt: "Construction site aerial view", category: "Construction" },
  { src: "https://images.pexels.com/photos/7174113/pexels-photo-7174113.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", alt: "Luxury living room interior", category: "Interior" },
  { src: "https://images.pexels.com/photos/8082243/pexels-photo-8082243.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", alt: "Stylish living room design", category: "Interior" },
  { src: "https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", alt: "Elegant home interior", category: "Interior" },
  { src: "https://images.pexels.com/photos/7722168/pexels-photo-7722168.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", alt: "Modern apartment design", category: "Interior" },
];

const categories = ["All", "Houses", "Plots", "Construction", "Interior"];

export default function GalleryPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-green py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white font-heading mb-4">Gallery</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">Browse our portfolio of houses, plots, and construction projects</p>
        </div>
      </section>

      {/* Category Pills */}
      <section className="bg-white border-b border-gray-100 sticky top-16 lg:top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat, i) => (
              <span
                key={cat}
                className={`px-5 py-2 rounded-full text-sm font-semibold cursor-pointer transition-colors duration-200 ${
                  i === 0 ? "bg-brand-green text-white" : "bg-brand-cream text-brand-green hover:bg-brand-green hover:text-white"
                }`}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {galleryItems.map((item, idx) => (
              <div
                key={idx}
                className="break-inside-avoid bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-brand-green-dark/0 group-hover:bg-brand-green-dark/40 transition-colors duration-300 flex items-center justify-center">
                    <span className="text-white text-4xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">🔍</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-brand-text-light text-sm">{item.alt}</span>
                    <span className="bg-brand-green/10 text-brand-green px-3 py-1 rounded-full text-xs font-semibold">{item.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
