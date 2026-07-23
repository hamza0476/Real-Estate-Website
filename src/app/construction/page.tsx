import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Construction & Development | EHN Property Solutions",
  description: "Complete construction solutions — Grey Structure, Turnkey Projects, Interior Design, and Renovation services.",
};

const categories = [
  {
    title: "Grey Structure",
    icon: "🏗️",
    image: "https://images.pexels.com/photos/31197870/pexels-photo-31197870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    desc: "Complete grey structure construction from foundation to roof. We use premium materials and skilled labor to ensure structural integrity and durability.",
    features: ["Foundation & Basement", "Column & Beam Structure", "Brick Work & Plastering", "Roof Casting", "Plumbing & Electrical Rough-in"],
  },
  {
    title: "Turnkey Projects",
    icon: "🔑",
    image: "https://images.pexels.com/photos/7031600/pexels-photo-7031600.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    desc: "Move-in ready homes from design to completion. We handle everything so you can simply turn the key and start living.",
    features: ["Complete Design & Architecture", "Grey Structure + Finishing", "Kitchen & Bathroom Fitting", "Electrical & Plumbing", "Garden & Exterior"],
  },
  {
    title: "Interior Design",
    icon: "🎨",
    image: "https://images.pexels.com/photos/7174113/pexels-photo-7174113.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    desc: "Transform your space with premium interior design services. From modern minimalist to classic luxury, we bring your vision to life.",
    features: ["Living Room Design", "Bedroom & Bathroom Design", "Kitchen Remodeling", "Custom Furniture", "Lighting Design"],
  },
  {
    title: "Renovation",
    icon: "🔨",
    image: "https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    desc: "Breathe new life into your existing property with our expert renovation services. We modernize and upgrade while maintaining structural integrity.",
    features: ["Structural Renovation", "Facade Upgrade", "Room Extension", "Flooring & Tiling", "Paint & Finishing"],
  },
];

export default function ConstructionPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-20 min-h-[50vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.pexels.com/photos/37031068/pexels-photo-37031068.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920')" }}
        />
        <div className="absolute inset-0 bg-brand-green-dark/85" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center w-full">
          <h1 className="text-4xl sm:text-5xl font-bold text-white font-heading mb-4">Construction & Development</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            From grey structure to turnkey — we build your dreams with quality, precision, and care.
          </p>
          <a
            href="https://wa.me/923334818866?text=Hi%2C%20I%20want%20a%20free%20construction%20quote"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-gold hover:bg-brand-gold-dark text-brand-green-dark px-8 py-3.5 rounded-full font-bold text-lg transition-colors duration-200 inline-block"
          >
            🏗️ Get Free Quote
          </a>
        </div>
      </section>

      {/* Construction Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
          {categories.map((cat, idx) => (
            <div key={cat.title} className={`grid lg:grid-cols-2 gap-12 items-center`}>
              <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                <div className="text-4xl mb-3">{cat.icon}</div>
                <h2 className="text-3xl font-bold text-brand-green font-heading mb-4">{cat.title}</h2>
                <p className="text-brand-text-light leading-relaxed mb-6">{cat.desc}</p>
                <ul className="space-y-3 mb-6">
                  {cat.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <span className="text-brand-gold">✔️</span>
                      <span className="text-brand-text-light text-sm">{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://wa.me/923334818866?text=Hi%2C%20I%20want%20a%20free%20quote%20for%20" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-green hover:bg-brand-green-dark text-white px-6 py-3 rounded-full font-semibold transition-colors duration-200 inline-block"
                >
                  Get Free Quote
                </a>
              </div>
              <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="rounded-2xl shadow-xl w-full h-[350px] object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-green font-heading mb-3">Our Process</h2>
            <p className="text-brand-text-light max-w-2xl mx-auto">Simple, transparent, and efficient construction process</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "Free consultation to understand your requirements and budget", icon: "💬" },
              { step: "02", title: "Design & Planning", desc: "Architectural design, 3D visualization, and project planning", icon: "📐" },
              { step: "03", title: "Construction", desc: "Quality construction with regular progress updates", icon: "🏗️" },
              { step: "04", title: "Handover", desc: "Quality inspection and key handover on schedule", icon: "🔑" },
            ].map((p) => (
              <div key={p.step} className="text-center bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="text-4xl mb-3">{p.icon}</div>
                <div className="text-brand-gold font-bold text-sm mb-2">Step {p.step}</div>
                <h3 className="font-bold text-lg text-brand-green mb-2">{p.title}</h3>
                <p className="text-brand-text-light text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-green">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading mb-4">Ready to Build Your Dream Home?</h2>
          <p className="text-white/80 mb-8">Get a free construction quote today. No obligations.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/923334818866?text=Hi%2C%20I%20want%20a%20free%20construction%20quote"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-gold hover:bg-brand-gold-dark text-brand-green-dark px-8 py-3 rounded-full font-bold transition-colors duration-200"
            >
              🏗️ Get Free Quote
            </a>
            <Link href="/contact" className="bg-white hover:bg-gray-100 text-brand-green px-8 py-3 rounded-full font-bold transition-colors duration-200">
              📞 Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
