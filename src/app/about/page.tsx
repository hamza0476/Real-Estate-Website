import type { Metadata } from "next";
import Link from "next/link";
import FounderPhoto from "@/components/FounderPhoto";

export const metadata: Metadata = {
  title: "About Us | EHN Property Solutions",
  description: "Learn about Elite Horizon Nexus Property Solutions — our mission, vision, and why we are the trusted choice for real estate.",
};

const values = [
  { icon: "🎯", title: "Integrity", desc: "We uphold the highest ethical standards in every transaction, ensuring complete transparency." },
  { icon: "🤝", title: "Trust", desc: "Building long-term relationships with clients through honest and reliable service." },
  { icon: "💡", title: "Innovation", desc: "Leveraging modern technology and market insights to deliver the best results." },
  { icon: "🏆", title: "Excellence", desc: "Striving for the highest quality in everything we do, from service to execution." },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-green via-brand-green-dark to-brand-green py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white font-heading mb-4">About Us</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">Discover the story behind Elite Horizon Nexus Property Solutions</p>
        </div>
      </section>

      {/* Company Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-brand-green font-heading mb-6">
                Who We <span className="text-brand-gold">Are</span>
              </h2>
              <p className="text-brand-text-light leading-relaxed mb-4">
                Elite Horizon Nexus Property Solutions (EHN) is a leading real estate company based in Lahore, Pakistan. 
                Founded with a vision to transform the real estate experience, we specialize in residential and commercial 
                property transactions, construction, and investment consultancy.
              </p>
              <p className="text-brand-text-light leading-relaxed mb-4">
                With a team of seasoned professionals and deep market expertise, we have successfully facilitated 
                hundreds of property transactions across DHA, Bahria Town, Lake City, and other premium locations 
                in Lahore and beyond.
              </p>
              <p className="text-brand-text-light leading-relaxed">
                Our commitment to transparency, integrity, and client satisfaction has earned us the trust of 
                homebuyers, investors, and property developers alike. At EHN, we don&apos;t just sell properties — 
                we build lasting relationships.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/7031602/pexels-photo-7031602.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                alt="Modern residential development"
                className="rounded-2xl shadow-3d w-full"
              />
              <div className="absolute -bottom-6 -left-6 glass-gold text-brand-green-dark p-6 rounded-xl shadow-3d">
                <div className="text-3xl font-bold font-heading">10+</div>
                <div className="text-sm font-semibold">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-10">
            <div className="card-3d rounded-2xl p-10">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold text-brand-green font-heading mb-4">Our Mission</h3>
              <p className="text-brand-text-light leading-relaxed">
                To provide exceptional real estate services that empower our clients to make informed decisions. 
                We strive to be the most trusted name in property solutions by delivering transparency, value, 
                and unmatched customer experience in every interaction.
              </p>
            </div>
            <div className="card-3d rounded-2xl p-10">
              <div className="text-4xl mb-4">🔭</div>
              <h3 className="text-2xl font-bold text-brand-green font-heading mb-4">Our Vision</h3>
              <p className="text-brand-text-light leading-relaxed">
                To become Pakistan&apos;s most reliable and innovative real estate company, setting new standards 
                of excellence in property transactions, construction, and investment advisory. We envision a 
                future where every property deal is transparent, efficient, and rewarding.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-green font-heading mb-3">Our Core Values</h2>
            <p className="text-brand-text-light max-w-2xl mx-auto">The principles that guide everything we do</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <div key={v.title} className="text-center card-3d rounded-2xl p-8 group hover:shadow-3d-hover transition-all duration-200">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-fast">{v.icon}</div>
                <h3 className="text-xl font-bold text-brand-green mb-2 group-hover:text-brand-gold transition-fast">{v.title}</h3>
                <p className="text-brand-text-light text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder / Owner */}
      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="text-brand-gold font-semibold text-sm uppercase tracking-wider">Leadership</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-green font-heading mt-3 mb-4">Meet Our Founder</h2>
            <p className="text-brand-text-light max-w-2xl mx-auto">The visionary behind EHN Property Solutions</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            {/* Founder Info — Left */}
            <div className="order-2 lg:order-1">
              <div className="card-3d rounded-2xl p-8 sm:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-14 h-14 bg-brand-green/10 rounded-2xl flex items-center justify-center">
                    <svg className="w-7 h-7 text-brand-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-brand-green font-heading">Haseeb Yawar Jutt</h3>
                    <p className="text-brand-gold font-semibold text-sm">Founder & CEO</p>
                  </div>
                </div>
                <p className="text-brand-text-light leading-relaxed mb-4">
                  With over 10 years of experience in the real estate industry, Haseeb Yawar Jutt founded EHN Property Solutions 
                  with a clear vision — to bring transparency, trust, and professionalism to Pakistan&apos;s property market.
                </p>
                <p className="text-brand-text-light leading-relaxed mb-6">
                  Under his leadership, EHN has grown into one of Lahore&apos;s most trusted real estate firms, 
                  helping hundreds of families find their dream homes and investors achieve maximum returns.
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { value: "10+", label: "Years Experience" },
                    { value: "250+", label: "Properties Sold" },
                    { value: "500+", label: "Happy Clients" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-brand-green/5 rounded-xl p-3 text-center">
                      <div className="text-xl font-bold text-brand-green font-heading">{stat.value}</div>
                      <div className="text-xs text-brand-text-light mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Founder Photo — Right */}
            <div className="order-1 lg:order-2">
              <FounderPhoto />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-brand-green via-brand-green-dark to-brand-green">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-heading mb-3">Why Choose EHN?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              "Trusted Company with 10+ years of experience",
              "100% Verified and documented properties",
              "Transparent deals with no hidden charges",
              "Expert team of real estate professionals",
              "Fast documentation and transfer process",
              "Smart investment guidance for maximum ROI",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 glass rounded-xl p-5">
                <span className="text-brand-gold text-xl shrink-0">✔️</span>
                <span className="text-white text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-green font-heading mb-4">Ready to Work With Us?</h2>
          <p className="text-brand-text-light mb-8">Contact our team today for a free consultation.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="glass-gold text-brand-green-dark px-8 py-3 rounded-full font-bold transition-fast btn-3d shadow-3d hover:scale-105">
              📞 Contact Us
            </Link>
            <a href="https://wa.me/923334818866" target="_blank" rel="noopener noreferrer" className="glass-whatsapp text-white px-8 py-3 rounded-full font-bold transition-fast btn-3d shadow-3d hover:scale-105 flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
