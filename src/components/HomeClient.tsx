"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { SITE } from "@/lib/constants";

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

const serviceIcons: Record<string, React.ReactNode> = {
  "Buy Property": (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
  ),
  "Sell Property": (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  "Rent Property": (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
    </svg>
  ),
  Construction: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
    </svg>
  ),
  "Legal Advisory": (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z" />
    </svg>
  ),
  Investment: (
    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
    </svg>
  ),
};

export default function HomeClient({ services, whyChooseUs, featuredProperties, reviews }: HomeClientProps) {
  const { t, language } = useLanguage();
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewForm, setReviewForm] = useState({ name: "", rating: 5, review: "" });
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewMessage, setReviewMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setReviewLoading(true);
    setReviewMessage(null);

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reviewForm),
      });

      if (res.ok) {
        setReviewMessage({ type: "success", text: t("reviewSubmitted") });
        setReviewForm({ name: "", rating: 5, review: "" });
        setTimeout(() => {
          setShowReviewModal(false);
          setReviewMessage(null);
        }, 2500);
      } else {
        const data = await res.json();
        setReviewMessage({ type: "error", text: data.error || t("reviewFailed") });
      }
    } catch {
      setReviewMessage({ type: "error", text: t("reviewFailed") });
    } finally {
      setReviewLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center gpu-accelerated"
          style={{ backgroundImage: "url('https://images.pexels.com/photos/7031598/pexels-photo-7031598.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-green-dark/95 via-brand-green-dark/80 to-brand-green-dark/40" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-32 right-32 w-96 h-96 bg-brand-gold rounded-full blur-[120px]" />
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-emerald-400 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-3xl animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 px-5 py-2.5 rounded-full mb-8">
              <span className="w-2 h-2 bg-brand-gold rounded-full animate-pulse" />
              <span className="text-white text-sm font-medium">{t("trustedPartner")}</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] font-heading mb-6">
              {t("companyName")}
              <span className="block text-brand-gold-light mt-2">{t("propertySolutions")}</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/75 font-light mb-10 max-w-xl leading-relaxed">
              &ldquo;{t("tagline")}&rdquo;
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              {[t("buy"), t("sell"), t("rent"), t("constructionDev")].map((s) => (
                <span key={s} className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-5 py-2 rounded-full text-sm font-medium">
                  {s}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="glass-gold text-brand-green-dark px-8 py-4 rounded-full font-bold text-base inline-flex items-center gap-2 btn-3d shadow-3d"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                {t("contactUs")}
              </Link>
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-whatsapp text-white px-8 py-4 rounded-full font-bold text-base inline-flex items-center gap-2 btn-3d shadow-3d"
              >
                <WhatsAppIcon className="w-5 h-5" />
                {t("whatsAppNow")}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Company Intro */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-brand-gold font-semibold text-sm uppercase tracking-wider">
              {language === "ur" ? "خوش آمدید" : "Welcome to"}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-green font-heading mt-3 mb-6">
              EHN Property Solutions
            </h2>
            <p className="text-lg text-brand-text-light leading-relaxed mb-10 max-w-3xl mx-auto">
              {language === "ur"
                ? "ایلیٹ ہورائزن نیکسس پراپرٹی سولیوشنز لاہور، پاکستان میں ایک معروف رئیل اسٹیٹ کمپنی ہے۔ ہم DHA، بحریہ ٹاؤن، لیک سٹی اور دیگر اہم علاقوں میں جائیدادوں کی خرید و فروخت میں مہارت رکھتے ہیں۔"
                : "Elite Horizon Nexus Property Solutions is a premier real estate company based in Lahore, Pakistan. With years of experience, we specialize in buying, selling, and renting properties across DHA, Bahria Town, Lake City, and more. Our commitment to transparency and client satisfaction sets us apart."}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { icon: "250+", label: language === "ur" ? "پراپرٹیز فروخت" : "Properties Sold" },
                { icon: "500+", label: language === "ur" ? "خوش کلائنٹس" : "Happy Clients" },
                { icon: "10+", label: language === "ur" ? "سال کا تجربہ" : "Years Experience" },
              ].map((stat) => (
                <div key={stat.label} className="card-3d rounded-xl px-8 py-5 text-center min-w-[140px]">
                  <div className="text-2xl font-bold text-brand-green font-heading">{stat.icon}</div>
                  <div className="text-brand-text-light text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-brand-cream relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-green/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <span className="text-brand-gold font-semibold text-sm uppercase tracking-wider">{t("ourServices")}</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-green font-heading mt-3 mb-4">
              {language === "ur" ? "آپ کی ضروریات کے مطابق خدمات" : "Solutions For Every Need"}
            </h2>
            <p className="text-brand-text-light max-w-2xl mx-auto">
              {language === "ur" ? "آپ کی ضروریات کے مطابق جامع رئیل اسٹیٹ خدمات" : "Comprehensive real estate solutions tailored to your needs"}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service.title} className="card-3d rounded-2xl p-8 group">
                <div className="w-14 h-14 rounded-2xl bg-brand-green/10 flex items-center justify-center text-brand-green mb-5 group-hover:scale-110 transition-all duration-300">
                  {serviceIcons[service.title] || <span className="text-2xl">{service.icon}</span>}
                </div>
                <h3 className="text-xl font-bold text-brand-green mb-3 font-heading group-hover:text-brand-gold transition-colors duration-300">
                  {language === "ur" ? service.titleUr : service.title}
                </h3>
                <p className="text-brand-text-light text-sm leading-relaxed">
                  {language === "ur" ? service.descUr : service.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-14">
            <Link href="/services" className="bg-brand-green hover:bg-brand-green-dark text-white px-8 py-3.5 rounded-full font-semibold inline-flex items-center gap-2 btn-3d shadow-3d transition-all">
              {language === "ur" ? "تمام خدمات دیکھیں" : "View All Services"}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Areas We Serve */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-brand-green/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <span className="text-brand-gold font-semibold text-sm uppercase tracking-wider">
              {language === "ur" ? "ہمارے علاقے" : "Our Locations"}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-green font-heading mt-3 mb-4">
              {language === "ur" ? "ہم جہاں خدمات فراہم کرتے ہیں" : "Areas We Serve"}
            </h2>
            <p className="text-brand-text-light max-w-2xl mx-auto">
              {language === "ur" ? "لاہور بھر میں جائیدادوں کی خرید و فروخت اور کرایے کی خدمات" : "Buy, sell, and rent properties across Lahore's top localities"}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Left — Areas */}
            <div className="card-3d rounded-2xl p-8 sm:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-brand-green/10 rounded-2xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-brand-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-brand-green font-heading">
                    {language === "ur" ? " محلے" : "Localities"}
                  </h3>
                  <p className="text-brand-text-light text-sm">
                    {language === "ur" ? "11 اہم علاقوں میں دستیاب" : "Available in 11 key areas"}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { name: "Valencia Town", emoji: "🏘️" },
                  { name: "Wapda Town", emoji: "🏗️" },
                  { name: "Tariq Garden", emoji: "🌿" },
                  { name: "NFC", emoji: "🏛️" },
                  { name: "Johar Town", emoji: "🌆" },
                  { name: "UET", emoji: "🎓" },
                  { name: "Audit & Accounts", emoji: "📊" },
                  { name: "Muhafiz Town", emoji: "🛡️" },
                  { name: "Nasheman Iqbal", emoji: "🕌" },
                  { name: "Engineer Town", emoji: "⚙️" },
                  { name: "DHA Rahbar", emoji: "🌟" },
                ].map((area) => (
                  <Link
                    key={area.name}
                    href={`/properties?area=${area.name.toLowerCase().replace(/\s+/g, "").replace(/&/g, "")}`}
                    className="group/area bg-brand-green/5 hover:bg-brand-green border border-brand-green/10 hover:border-brand-green rounded-xl p-3 text-center transition-all duration-200 hover:scale-105 hover:shadow-3d"
                  >
                    <div className="text-xl mb-1">{area.emoji}</div>
                    <div className="text-xs font-semibold text-brand-green group-hover/area:text-white transition-colors duration-200 leading-tight">
                      {area.name}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right — Services */}
            <div>
              <h3 className="text-2xl font-bold text-brand-green font-heading mb-6">
                {language === "ur" ? "ہماری خدمات" : "What We Offer"}
              </h3>
              <div className="space-y-4">
                {[
                  {
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                      </svg>
                    ),
                    title: language === "ur" ? "پراپرٹی فروخت" : "Sell Property",
                    desc: language === "ur" ? "اپنی پراپرٹی کو بہترین قیمت پر فروخت کریں" : "Get the best price for your property",
                    color: "bg-blue-50 text-blue-600 border-blue-100",
                  },
                  {
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
                      </svg>
                    ),
                    title: language === "ur" ? "پراپرٹی خریداری" : "Purchase Property",
                    desc: language === "ur" ? "اپنے خوابوں کی پراپرٹی تلاش کریں" : "Find your dream property in prime locations",
                    color: "bg-emerald-50 text-emerald-600 border-emerald-100",
                  },
                  {
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L12 12.75 6.429 9.75m11.142 0l4.179 2.25-9.75 5.25-9.75-5.25 4.179-2.25" />
                      </svg>
                    ),
                    title: language === "ur" ? "کرایے پر" : "Rent Property",
                    desc: language === "ur" ? "کرایے پر گھر یا دکان تلاش کریں" : "Find houses or shops for rent easily",
                    color: "bg-violet-50 text-violet-600 border-violet-100",
                  },
                  {
                    icon: (
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.1-5.1m5.1 5.1L17.25 9m-5.83 6.17l-5.1-5.1m5.1 5.1L17.25 9m-5.83 6.17l5.1-5.1" />
                      </svg>
                    ),
                    title: language === "ur" ? "تعمیرات" : "Construction",
                    desc: language === "ur" ? "گھر کی تعمیر یا رینویشن کریں" : "Build or renovate your home with experts",
                    color: "bg-amber-50 text-amber-600 border-amber-100",
                  },
                ].map((service) => (
                  <div key={service.title} className={`flex items-center gap-4 ${service.color} border rounded-xl p-5 hover:scale-[1.02] transition-all duration-200 hover:shadow-3d`}>
                    <div className="w-12 h-12 rounded-xl bg-white/80 flex items-center justify-center flex-shrink-0">
                      {service.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{service.title}</h4>
                      <p className="text-xs opacity-75 mt-0.5">{service.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Link href="/properties" className="bg-brand-green hover:bg-brand-green-dark text-white px-6 py-3 rounded-full font-semibold inline-flex items-center gap-2 btn-3d shadow-3d transition-all text-sm w-full justify-center">
                  {language === "ur" ? "تمام پراپرٹیز دیکھیں" : "Browse All Properties"}
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-gold font-semibold text-sm uppercase tracking-wider">{t("featured")}</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-green font-heading mt-3 mb-4">
              {language === "ur" ? "نمایاں پراپرٹیز" : "Featured Properties"}
            </h2>
            <p className="text-brand-text-light max-w-2xl mx-auto">
              {language === "ur" ? "پریمیم علاقوں سے منتخب پراپرٹیز" : "Handpicked properties from premium locations"}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <div className="w-16 h-16 bg-brand-green/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-brand-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                  </svg>
                </div>
                <p className="text-brand-text-light">
                  {language === "ur" ? "ابھی تک کوئی پراپرٹی شامل نہیں کی گئی" : "No properties listed yet"}
                </p>
              </div>
            ) : featuredProperties.map((property) => (
              <div key={property.id} className="card-3d rounded-2xl overflow-hidden group">
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={property.imageUrl}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-4 left-4 glass-gold text-brand-green-dark px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    ⭐ {t("featured")}
                  </div>
                  <div className="absolute bottom-4 right-4 glass-dark text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    {property.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-brand-green mb-2 group-hover:text-brand-gold transition-fast font-heading">{property.title}</h3>
                  <div className="flex items-center gap-3 text-sm text-brand-text-light mb-3">
                    <span className="flex items-center gap-1">📍 {property.location}</span>
                    <span className="flex items-center gap-1">📐 {property.size}</span>
                  </div>
                  <p className="text-brand-text-light text-sm mb-5 line-clamp-2 leading-relaxed">{property.description}</p>
                  <Link
                    href="/properties"
                    className="w-full block text-center bg-brand-green hover:bg-brand-green-dark text-white py-3 rounded-xl font-semibold btn-3d shadow-3d transition-all"
                  >
                    {t("viewDetails")}
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-14">
            <Link href="/properties" className="glass-gold text-brand-green-dark px-8 py-3.5 rounded-full font-bold inline-flex items-center gap-2 btn-3d shadow-3d transition-all">
              {language === "ur" ? "تمام پراپرٹیز دیکھیں" : "View All Properties"}
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-green-dark via-brand-green to-emerald-700" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-brand-gold rounded-full blur-[100px]" />
          <div className="absolute bottom-20 left-20 w-64 h-64 bg-white rounded-full blur-[80px]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <span className="text-brand-gold-light font-semibold text-sm uppercase tracking-wider">{t("whyChooseUs")}</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-heading mt-3 mb-4">
              {language === "ur" ? "ہمیں کیوں چنیں" : "Why Choose EHN?"}
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              {language === "ur" ? "ہم ہر معاملے میں فضیلت فراہم کرتے ہیں" : "We deliver excellence in every transaction"}
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {whyChooseUs.map((item) => (
              <div key={item.text} className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-brand-gold/20 flex items-center justify-center text-brand-gold-light mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-white text-sm font-semibold leading-snug">{language === "ur" ? item.textUr : item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-cream relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-green/5 rounded-full -translate-y-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <span className="text-brand-gold font-semibold text-sm uppercase tracking-wider">{t("testimonials")}</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-green font-heading mt-3 mb-4">
              {language === "ur" ? "ہمارے کلائنٹس کیا کہتے ہیں" : "What Our Clients Say"}
            </h2>
            <p className="text-brand-text-light max-w-2xl mx-auto">
              {language === "ur" ? "سینکڑوں خوش کلائنٹس کا اعتماد" : "Trusted by hundreds of happy clients"}
            </p>
          </div>

          {/* Featured Review */}
          {reviews.length > 0 && (
            <div className="max-w-3xl mx-auto mb-12">
              <div className="card-3d rounded-2xl p-8 sm:p-10 text-center relative">
                <div className="absolute top-6 left-8 text-6xl text-brand-green/10 font-serif leading-none">&ldquo;</div>
                <div className="flex justify-center gap-1.5 mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className={`w-6 h-6 ${i < reviews[0].rating ? "text-brand-gold" : "text-gray-300"}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-brand-text text-lg leading-relaxed mb-6 italic relative z-10">
                  &ldquo;{reviews[0].review}&rdquo;
                </p>
                <div className="flex items-center justify-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-brand-green to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {reviews[0].name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <span className="font-bold text-brand-green block">{reviews[0].name}</span>
                    <span className="text-brand-text-light text-xs">{language === "ur" ? "تصدیق شدہ کلائنٹ" : "Verified Client"}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Other Reviews */}
          {reviews.length > 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.slice(1).map((review) => (
                <div key={review.id} className="card-3d rounded-2xl p-6 group">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} className={`w-5 h-5 ${i < review.rating ? "text-brand-gold" : "text-gray-300"}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-brand-text-light text-sm leading-relaxed mb-5 italic line-clamp-4">
                    &ldquo;{review.review}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-brand-green to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
                      {review.name.charAt(0)}
                    </div>
                    <span className="font-semibold text-brand-green text-sm">{review.name}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Write a Review Button */}
          <div className="text-center mt-12">
            <button
              onClick={() => setShowReviewModal(true)}
              className="bg-brand-green hover:bg-brand-green-dark text-white px-8 py-3.5 rounded-full font-bold inline-flex items-center gap-2 btn-3d shadow-3d transition-all"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
              </svg>
              {t("writeReview")}
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-green-dark via-brand-green to-emerald-700" />
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-10 right-10 w-80 h-80 bg-brand-gold rounded-full blur-[120px]" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-white rounded-full blur-[100px]" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-heading mb-6">
            {language === "ur" ? "اپنے خوابوں کی پراپرٹی تلاش کرنے کے لیے تیار ہیں؟" : "Ready to Find Your Dream Property?"}
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            {language === "ur"
              ? "ہماری ماہر ٹیم آپ کی رہنمائی کے لیے تیار ہے۔ آج ہی مفت مشاورت کے لیے رابطہ کریں۔"
              : "Let our expert team guide you through your next real estate investment. Contact us today for a free consultation."}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="glass-gold text-brand-green-dark px-8 py-4 rounded-full font-bold text-lg inline-flex items-center gap-2 btn-3d shadow-3d"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              {t("contactUs")}
            </Link>
            <a
              href={`https://wa.me/${SITE.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-whatsapp text-white px-8 py-4 rounded-full font-bold text-lg inline-flex items-center gap-2 btn-3d shadow-3d"
            >
              <WhatsAppIcon className="w-5 h-5" />
              {t("whatsAppNow")}
            </a>
          </div>
        </div>
      </section>

      {/* Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowReviewModal(false)} />
          <div className="relative bg-white rounded-2xl shadow-3d w-full max-w-md p-8 animate-fade-in-up">
            <button
              onClick={() => setShowReviewModal(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors"
            >
              ✕
            </button>

            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-brand-green/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-brand-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-brand-green font-heading">{t("writeReview")}</h3>
              <p className="text-brand-text-light text-sm mt-1">Share your experience with us</p>
            </div>

            {reviewMessage && (
              <div className={`mb-4 px-4 py-3 rounded-lg text-sm ${
                reviewMessage.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
              }`}>
                {reviewMessage.text}
              </div>
            )}

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t("yourName")}</label>
                <input
                  type="text"
                  required
                  value={reviewForm.name}
                  onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-brand-green outline-none text-sm"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t("rating")}</label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                      className="transition-transform hover:scale-110"
                    >
                      <svg
                        className={`w-8 h-8 ${star <= reviewForm.rating ? "text-brand-gold" : "text-gray-300"}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t("yourReview")}</label>
                <textarea
                  required
                  rows={4}
                  value={reviewForm.review}
                  onChange={(e) => setReviewForm({ ...reviewForm, review: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-brand-green outline-none text-sm resize-none"
                  placeholder="Tell us about your experience..."
                />
              </div>

              <button
                type="submit"
                disabled={reviewLoading}
                className="w-full bg-brand-green hover:bg-brand-green-dark text-white py-3 rounded-xl font-semibold text-sm transition-all disabled:opacity-50 btn-3d shadow-3d"
              >
                {reviewLoading ? "Submitting..." : t("submitReview")}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
