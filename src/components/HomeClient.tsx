"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

type Service = {
  icon: string;
  title: string;
  titleUr: string;
  desc: string;
  descUr: string;
};

type WhyChooseItem = {
  icon: string;
  text: string;
  textUr: string;
};

type Property = {
  id: number;
  title: string;
  location: string;
  size: string;
  price: string;
  description: string;
  imageUrl: string;
  featured: boolean;
  propertyType: string;
  createdAt: string;
};

type Review = {
  id: number;
  name: string;
  rating: number;
  review: string;
  createdAt: string;
};

type HomeClientProps = {
  services: Service[];
  whyChooseUs: WhyChooseItem[];
  featuredProperties: Property[];
  reviews: Review[];
};

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function HomeClient({ services, whyChooseUs, featuredProperties, reviews }: HomeClientProps) {
  const { t, language } = useLanguage();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center gpu-accelerated"
          style={{ backgroundImage: "url('https://images.pexels.com/photos/7031598/pexels-photo-7031598.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-green-dark/95 via-brand-green-dark/70 to-brand-green-dark/30" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-brand-gold rounded-full" />
              <span className="text-white text-sm font-medium">{t("trustedPartner")}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight font-heading mb-5">
              {t("companyName")}
              <span className="block text-brand-gold-light">{t("propertySolutions")}</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/80 font-light mb-8">
              &ldquo;{t("tagline")}&rdquo;
            </p>

            {/* Service pills */}
            <div className="flex flex-wrap gap-3 mb-10">
              {[t("buy"), t("sell"), t("rent"), t("constructionDev")].map((s) => (
                <span key={s} className="border border-white/25 text-white px-4 py-1.5 rounded-full text-sm font-medium">
                  {s}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="btn-gold px-7 py-3.5 rounded-full font-semibold text-base inline-flex items-center gap-2"
              >
                {t("contactUs")}
              </Link>
              <a
                href="https://wa.me/923334818866"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp px-7 py-3.5 rounded-full font-semibold text-base inline-flex items-center gap-2"
              >
                <WhatsAppIcon className="w-5 h-5" />
                {t("whatsAppNow")}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Company Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-green font-heading mb-6">
              {language === "ur" ? "خوش آمدید" : "Welcome to"} <span className="text-brand-gold">EHN Property Solutions</span>
            </h2>
            <p className="text-lg text-brand-text-light leading-relaxed mb-8">
              {language === "ur"
                ? "ایلیٹ ہورائزن نیکسس پراپرٹی سولیوشنز لاہور، پاکستان میں ایک معروف رئیل اسٹیٹ کمپنی ہے۔ ہم DHA، بحریہ ٹاؤن، لیک سٹی اور دیگر اہم علاقوں میں جائیدادوں کی خرید و فروخت میں مہارت رکھتے ہیں۔"
                : "Elite Horizon Nexus Property Solutions is a premier real estate company based in Lahore, Pakistan. With years of experience, we specialize in buying, selling, and renting properties across DHA, Bahria Town, Lake City, and more. Our commitment to transparency and client satisfaction sets us apart."}
            </p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              {[t("buy"), t("sell"), t("rent"), t("constructionDev")].map((item, i) => (
                <span key={item} className="flex items-center gap-3">
                  <span className="text-brand-green font-semibold text-base sm:text-lg">{item}</span>
                  {i < 3 && <span className="text-brand-gold">•</span>}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-green font-heading mb-3">{t("ourServices")}</h2>
            <p className="text-brand-text-light max-w-2xl mx-auto">
              {language === "ur" ? "آپ کی ضروریات کے مطابق جامع رئیل اسٹیٹ خدمات" : "Comprehensive real estate solutions tailored to your needs"}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service.title} className="card-clean p-8">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-brand-green mb-3">
                  {language === "ur" ? service.titleUr : service.title}
                </h3>
                <p className="text-brand-text-light text-sm leading-relaxed">
                  {language === "ur" ? service.descUr : service.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services" className="btn-primary text-white px-8 py-3 rounded-full font-semibold inline-block">
              {language === "ur" ? "تمام خدمات دیکھیں" : "View All Services"}
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-green font-heading mb-3">
              {language === "ur" ? "نمایاں پراپرٹیز" : "Featured Properties"}
            </h2>
            <p className="text-brand-text-light max-w-2xl mx-auto">
              {language === "ur" ? "پریمیم علاقوں سے منتخب پراپرٹیز" : "Handpicked properties from premium locations"}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <div key={property.id} className="card-clean overflow-hidden group">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={property.imageUrl}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-brand-gold text-brand-green-dark px-3 py-1 rounded-full text-xs font-bold">
                    {t("featured")}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-brand-green-dark text-white px-4 py-2 rounded-full text-sm font-bold">
                    {property.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-brand-green mb-2">{property.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-brand-text-light mb-3">
                    <span>{property.location}</span>
                    <span>{property.size}</span>
                  </div>
                  <p className="text-brand-text-light text-sm mb-4 line-clamp-2">{property.description}</p>
                  <Link
                    href="/properties"
                    className="w-full block text-center btn-primary text-white py-2.5 rounded-xl font-semibold"
                  >
                    {t("viewDetails")}
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/properties" className="btn-gold text-brand-green-dark px-8 py-3 rounded-full font-semibold inline-block">
              {language === "ur" ? "تمام پراپرٹیز دیکھیں" : "View All Properties"}
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 surface-green">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-heading mb-3">{t("whyChooseUs")}</h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              {language === "ur" ? "ہم ہر معاملے میں فضیلت فراہم کرتے ہیں" : "We deliver excellence in every transaction"}
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {whyChooseUs.map((item) => (
              <div key={item.text} className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-fast">
                <div className="text-brand-gold-light text-4xl mb-3">{item.icon}</div>
                <p className="text-white text-sm font-semibold">{language === "ur" ? item.textUr : item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-green font-heading mb-3">
              {language === "ur" ? "ہمارے کلائنٹس کیا کہتے ہیں" : "What Our Clients Say"}
            </h2>
            <p className="text-brand-text-light max-w-2xl mx-auto">
              {language === "ur" ? "سینکڑوں خوش کلائنٹس کا اعتماد" : "Trusted by hundreds of happy clients"}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="card-clean p-6">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={`text-lg ${i < review.rating ? "text-brand-gold" : "text-gray-300"}`}>★</span>
                  ))}
                </div>
                <p className="text-brand-text-light text-sm leading-relaxed mb-4 italic">&ldquo;{review.review}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-green rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {review.name.charAt(0)}
                  </div>
                  <span className="font-semibold text-brand-green text-sm">{review.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 surface-green">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-heading mb-4">
            {language === "ur" ? "اپنے خوابوں کی پراپرٹی تلاش کرنے کے لیے تیار ہیں؟" : "Ready to Find Your Dream Property?"}
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            {language === "ur"
              ? "ہماری ماہر ٹیم آپ کی رہنمائی کے لیے تیار ہے۔ آج ہی مفت مشاورت کے لیے رابطہ کریں۔"
              : "Let our expert team guide you through your next real estate investment. Contact us today for a free consultation."}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="btn-gold text-brand-green-dark px-8 py-3.5 rounded-full font-semibold text-lg"
            >
              {t("contactUs")}
            </Link>
            <a
              href="https://wa.me/923334818866"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-white px-8 py-3.5 rounded-full font-semibold text-lg flex items-center gap-2"
            >
              <WhatsAppIcon className="w-5 h-5" />
              {t("whatsAppNow")}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
