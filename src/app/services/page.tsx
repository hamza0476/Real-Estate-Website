import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Our Services | EHN Property Solutions",
  description:
    "Comprehensive real estate services — Buy, Sell, Rent, Construction, Legal Advisory, and Investment Consultancy in Lahore.",
};

const services = [
  {
    icon: "🏡",
    title: "Buy Property",
    tagline: "Find Your Dream Home",
    desc: "Access exclusive property listings across prime locations in Lahore. Every property is verified, documented, and priced at the best market rates.",
    details: [
      "Access to exclusive property listings",
      "Verified and documented properties only",
      "Expert guidance throughout the buying process",
      "Best market rates guaranteed",
      "Complete documentation support",
    ],
    image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&q=80",
    color: "from-emerald-600 to-teal-700",
  },
  {
    icon: "🏢",
    title: "Sell Property",
    tagline: "Get the Best Value",
    desc: "Maximize your property's worth with our expert market analysis and vast network of genuine buyers. We handle everything from valuation to closing.",
    details: [
      "Free property valuation",
      "Exposure to thousands of buyers",
      "Professional property photography",
      "Market-competitive pricing strategy",
      "Quick and hassle-free transactions",
    ],
    image: "https://images.pexels.com/photos/7031600/pexels-photo-7031600.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&q=80",
    color: "from-blue-600 to-indigo-700",
  },
  {
    icon: "🔑",
    title: "Rent Property",
    tagline: "Premium Rentals",
    desc: "Premium rental properties for residential and commercial needs with flexible terms and thoroughly verified tenants.",
    details: [
      "Residential and commercial rentals",
      "Verified tenant screening",
      "Flexible lease terms",
      "Property management services",
      "Rent collection and maintenance support",
    ],
    image: "https://images.pexels.com/photos/164338/pexels-photo-164338.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&q=80",
    color: "from-violet-600 to-purple-700",
  },
  {
    icon: "🏗️",
    title: "Construction",
    tagline: "Build Your Vision",
    desc: "Complete construction solutions from grey structure to turnkey projects. Quality craftsmanship, modern design, and on-time delivery guaranteed.",
    details: [
      "Grey structure construction",
      "Turnkey project delivery",
      "Interior design and finishing",
      "Renovation and remodeling",
      "Quality materials and expert labor",
    ],
    image: "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&q=80",
    color: "from-amber-600 to-orange-700",
  },
  {
    icon: "⚖️",
    title: "Legal Advisory",
    tagline: "Expert Legal Guidance",
    desc: "Expert legal guidance for property documentation, ownership transfers, and dispute resolution. Protect your investments with proper legal counsel.",
    details: [
      "Property documentation verification",
      "Ownership transfer assistance",
      "Legal dispute resolution",
      "Property registration support",
      "Government liaison services",
    ],
    image: "https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&q=80",
    color: "from-slate-600 to-gray-700",
  },
  {
    icon: "📈",
    title: "Investment",
    tagline: "Grow Your Wealth",
    desc: "Strategic investment advice to maximize your returns in the real estate market. Data-driven insights for smart, profitable decisions.",
    details: [
      "Market trend analysis",
      "ROI forecasting",
      "Portfolio diversification strategy",
      "DHA file investment guidance",
      "Commercial investment opportunities",
    ],
    image: "https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&q=80",
    color: "from-emerald-700 to-green-800",
  },
];

const stats = [
  { number: "250+", label: "Properties Sold" },
  { number: "500+", label: "Happy Clients" },
  { number: "10+", label: "Years Experience" },
  { number: "25+", label: "Projects Completed" },
];

export default function ServicesPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-green-dark via-brand-green to-emerald-700" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-brand-gold rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8">
            <span className="w-2 h-2 bg-brand-gold rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium">Trusted Since 2009</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white font-heading mb-6 leading-tight">
            Our Services
          </h1>
          <p className="text-white/80 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
            Comprehensive real estate solutions tailored to your unique needs.
            From buying your dream home to building it from the ground up.
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative -mt-10 z-20 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl shadow-3d p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-brand-green font-heading">{stat.number}</div>
              <div className="text-brand-text-light text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-20">
            <span className="text-brand-gold font-semibold text-sm uppercase tracking-wider">What We Offer</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-green font-heading mt-3 mb-4">
              End-to-End Real Estate Solutions
            </h2>
            <p className="text-brand-text-light max-w-2xl mx-auto">
              Whether you are buying, selling, renting, or building — we have the expertise and network to make it happen seamlessly.
            </p>
          </div>

          <div className="space-y-8">
            {services.map((service, idx) => (
              <div
                key={service.title}
                className="card-3d rounded-2xl overflow-hidden"
              >
                <div className={`grid lg:grid-cols-2 ${idx % 2 === 1 ? "lg:direction-rtl" : ""}`}>
                  {/* Image Side */}
                  <div className={`relative min-h-[300px] lg:min-h-[400px] ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                    <img
                      src={service.image}
                      alt={service.title}
                      className="absolute inset-0 w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-60`} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <span className="text-7xl sm:text-8xl drop-shadow-lg">{service.icon}</span>
                        <div className="mt-4 glass-dark text-white px-6 py-2 rounded-full text-sm font-semibold inline-block">
                          {service.tagline}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className={`p-8 sm:p-10 lg:p-12 flex flex-col justify-center ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center text-2xl shadow-lg`}>
                        {service.icon}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-brand-green font-heading">{service.title}</h3>
                      </div>
                    </div>

                    <p className="text-brand-text-light leading-relaxed mb-6">{service.desc}</p>

                    <ul className="space-y-3 mb-8">
                      {service.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-3">
                          <span className="w-5 h-5 rounded-full bg-brand-green/10 flex items-center justify-center shrink-0 mt-0.5">
                            <svg className="w-3 h-3 text-brand-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          </span>
                          <span className="text-brand-text-light text-sm">{detail}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-dark text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all btn-3d shadow-3d w-fit"
                    >
                      Get Started
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <span className="text-brand-gold font-semibold text-sm uppercase tracking-wider">Why EHN</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-green font-heading mt-3 mb-4">
              Why Choose Us?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                ),
                title: "Verified Properties",
                desc: "Every listing is thoroughly verified for legal clarity and documentation accuracy.",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                ),
                title: "Prime Locations",
                desc: "Properties in DHA, Bahria Town, Johar Town, and other premium areas of Lahore.",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
                  </svg>
                ),
                title: "24/7 Support",
                desc: "Our team is always available via phone, WhatsApp, or in-person meetings.",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Best Market Rates",
                desc: "Competitive pricing with transparent negotiations — no hidden charges ever.",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
                  </svg>
                ),
                title: "Complete Documentation",
                desc: "We handle all paperwork — from agreements to registrations and transfers.",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                  </svg>
                ),
                title: "Trusted Network",
                desc: "Strong connections with builders, lawyers, and investors across Pakistan.",
              },
            ].map((item) => (
              <div key={item.title} className="card-3d rounded-2xl p-8 text-center group">
                <div className="w-16 h-16 rounded-2xl bg-brand-green/10 flex items-center justify-center text-brand-green mx-auto mb-5 group-hover:bg-brand-green group-hover:text-white transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-brand-green mb-2 font-heading">{item.title}</h3>
                <p className="text-brand-text-light text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-green-dark via-brand-green to-emerald-700" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-80 h-80 bg-brand-gold rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-heading mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Contact us today for a free consultation. Our team is ready to help you
            with all your real estate needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="glass-gold text-brand-green-dark px-8 py-3.5 rounded-full font-bold text-lg transition-all btn-3d shadow-3d inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              Contact Us
            </Link>
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-whatsapp text-white px-8 py-3.5 rounded-full font-bold text-lg transition-all btn-3d shadow-3d inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
