import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Services | EHN Property Solutions",
  description: "Comprehensive real estate services — Buy, Sell, Rent, Construction, Legal Advisory, and Investment Consultancy.",
};

const services = [
  {
    icon: "🏡",
    title: "Buy Property",
    desc: "Find your dream home from our curated collection of verified properties across prime locations in Lahore.",
    details: [
      "Access to exclusive property listings",
      "Verified and documented properties only",
      "Expert guidance throughout the buying process",
      "Best market rates guaranteed",
      "Complete documentation support",
    ],
  },
  {
    icon: "🏢",
    title: "Sell Property",
    desc: "Get the best value for your property with our expert market analysis and vast network of genuine buyers.",
    details: [
      "Free property valuation",
      "Exposure to thousands of buyers",
      "Professional property photography",
      "Market-competitive pricing strategy",
      "Quick and hassle-free transactions",
    ],
  },
  {
    icon: "🔑",
    title: "Rent Property",
    desc: "Premium rental properties for residential and commercial needs with flexible terms and verified tenants.",
    details: [
      "Residential and commercial rentals",
      "Verified tenant screening",
      "Flexible lease terms",
      "Property management services",
      "Rent collection and maintenance support",
    ],
  },
  {
    icon: "🏗️",
    title: "Construction & Development",
    desc: "Complete construction solutions from grey structure to turnkey projects with quality craftsmanship.",
    details: [
      "Grey structure construction",
      "Turnkey project delivery",
      "Interior design and finishing",
      "Renovation and remodeling",
      "Quality materials and expert labor",
    ],
  },
  {
    icon: "⚖️",
    title: "Legal Property Advisory",
    desc: "Expert legal guidance for property documentation, ownership transfers, and dispute resolution.",
    details: [
      "Property documentation verification",
      "Ownership transfer assistance",
      "Legal dispute resolution",
      "Property registration support",
      "Government liaison services",
    ],
  },
  {
    icon: "📈",
    title: "Investment Consultancy",
    desc: "Strategic investment advice to maximize your returns in the real estate market with data-driven insights.",
    details: [
      "Market trend analysis",
      "ROI forecasting",
      "Portfolio diversification strategy",
      "DHA file investment guidance",
      "Commercial investment opportunities",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-green py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white font-heading mb-4">Our Services</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">Comprehensive real estate solutions tailored to your unique needs</p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="space-y-16">
            {services.map((service, idx) => (
              <div key={service.title} className={`grid lg:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="text-5xl mb-4">{service.icon}</div>
                  <h2 className="text-3xl font-bold text-brand-green font-heading mb-4">{service.title}</h2>
                  <p className="text-brand-text-light leading-relaxed mb-6">{service.desc}</p>
                  <ul className="space-y-3">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3">
                        <span className="text-brand-gold shrink-0 mt-0.5">✔️</span>
                        <span className="text-brand-text-light text-sm">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`bg-brand-cream rounded-2xl p-10 flex items-center justify-center min-h-[300px] ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="text-center">
                    <div className="text-8xl mb-4">{service.icon}</div>
                    <h3 className="text-xl font-bold text-brand-green">{service.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-green">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-heading mb-4">Need Our Expert Services?</h2>
          <p className="text-white/80 text-lg mb-8">
            Get in touch today for a free consultation. Our team is ready to help you with all your real estate needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="bg-brand-gold hover:bg-brand-gold-dark text-brand-green-dark px-8 py-3.5 rounded-full font-bold text-lg transition-colors duration-200">
              📞 Contact Us
            </Link>
            <a href="https://wa.me/923334818866" target="_blank" rel="noopener noreferrer" className="bg-white hover:bg-gray-100 text-brand-green px-8 py-3.5 rounded-full font-bold text-lg transition-colors duration-200">
              🟢 WhatsApp Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
