"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

type Language = "en" | "ur";

type Translations = {
  [key: string]: {
    en: string;
    ur: string;
  };
};

const translations: Translations = {
  // Navigation
  home: { en: "Home", ur: "ہوم" },
  about: { en: "About", ur: "ہمارے بارے میں" },
  services: { en: "Services", ur: "خدمات" },
  properties: { en: "Properties", ur: "پراپرٹیز" },
  dhaFiles: { en: "DHA Files", ur: "DHA فائلز" },
  construction: { en: "Construction", ur: "تعمیرات" },
  gallery: { en: "Gallery", ur: "گیلری" },
  blog: { en: "Blog", ur: "بلاگ" },
  contact: { en: "Contact", ur: "رابطہ" },
  
  // Common
  whatsApp: { en: "WhatsApp", ur: "واٹس ایپ" },
  callNow: { en: "Call Now", ur: "ابھی کال کریں" },
  contactUs: { en: "Contact Us", ur: "ہم سے رابطہ کریں" },
  whatsAppNow: { en: "WhatsApp Now", ur: "ابھی واٹس ایپ کریں" },
  viewDetails: { en: "View Details", ur: "تفصیلات دیکھیں" },
  enquireNow: { en: "Enquire Now", ur: "ابھی پوچھیں" },
  getFreeQuote: { en: "Get Free Quote", ur: "مفت کوٹ حاصل کریں" },
  sendMessage: { en: "Send Message", ur: "پیغام بھیجیں" },
  bookAppointment: { en: "Book Appointment", ur: "اپوائنٹمنٹ بک کریں" },
  
  // Hero
  companyName: { en: "Elite Horizon Nexus", ur: "ایلیٹ ہورائزن نیکسس" },
  propertySolutions: { en: "Property Solutions", ur: "پراپرٹی سولیوشنز" },
  tagline: { en: "Building Connections. Creating Legacies.", ur: "رشتے بناتے ہیں۔ وراثتیں تخلیق کرتے ہیں۔" },
  trustedPartner: { en: "Your Trusted Real Estate Partner", ur: "آپ کا قابل اعتماد رئیل اسٹیٹ پارٹنر" },
  
  // Services
  buy: { en: "Buy", ur: "خریدیں" },
  sell: { en: "Sell", ur: "بیچیں" },
  rent: { en: "Rent", ur: "کرایہ" },
  constructionDev: { en: "Construction & Development", ur: "تعمیرات اور ترقی" },
  buyProperty: { en: "Buy Property", ur: "پراپرٹی خریدیں" },
  sellProperty: { en: "Sell Property", ur: "پراپرٹی بیچیں" },
  rentProperty: { en: "Rent Property", ur: "پراپرٹی کرایہ پر لیں" },
  legalAdvisory: { en: "Legal Property Advisory", ur: "قانونی مشاورت" },
  investmentConsultancy: { en: "Investment Consultancy", ur: "سرمایہ کاری مشاورت" },
  
  // Properties
  searchProperties: { en: "Search Properties", ur: "پراپرٹیز تلاش کریں" },
  city: { en: "City", ur: "شہر" },
  area: { en: "Area", ur: "علاقہ" },
  priceRange: { en: "Price Range", ur: "قیمت کی حد" },
  size: { en: "Size", ur: "سائز" },
  allCities: { en: "All Cities", ur: "تمام شہر" },
  allAreas: { en: "All Areas", ur: "تمام علاقے" },
  allPrices: { en: "All Prices", ur: "تمام قیمتیں" },
  allSizes: { en: "All Sizes", ur: "تمام سائز" },
  featured: { en: "Featured", ur: "نمایاں" },
  
  // Why Choose Us
  whyChooseUs: { en: "Why Choose Us", ur: "ہمیں کیوں چنیں" },
  trustedCompany: { en: "Trusted Company", ur: "قابل اعتماد کمپنی" },
  verifiedProperties: { en: "Verified Properties", ur: "تصدیق شدہ پراپرٹیز" },
  transparentDeals: { en: "Transparent Deals", ur: "شفاف سودے" },
  expertTeam: { en: "Expert Team", ur: "ماہر ٹیم" },
  fastDocumentation: { en: "Fast Documentation", ur: "تیز دستاویزات" },
  investmentGuidance: { en: "Investment Guidance", ur: "سرمایہ کاری رہنمائی" },
  
  // Contact
  fullName: { en: "Full Name", ur: "پورا نام" },
  email: { en: "Email", ur: "ای میل" },
  phone: { en: "Phone", ur: "فون" },
  message: { en: "Message", ur: "پیغام" },
  selectDate: { en: "Select Date", ur: "تاریخ منتخب کریں" },
  selectTime: { en: "Select Time", ur: "وقت منتخب کریں" },
  
  // Footer
  quickLinks: { en: "Quick Links", ur: "فوری روابط" },
  ourServices: { en: "Our Services", ur: "ہماری خدمات" },
  copyright: { en: "Copyright © 2026 Elite Horizon Nexus Property Solutions. All rights reserved.", ur: "حقوق محفوظ ہیں © 2026 ایلیٹ ہورائزن نیکسس پراپرٹی سولیوشنز۔" },
  
  // Misc
  secureConnection: { en: "Secure Connection", ur: "محفوظ کنکشن" },
  liveChat: { en: "Live Chat", ur: "لائیو چیٹ" },
  scanQR: { en: "Scan QR Code", ur: "QR کوڈ اسکین کریں" },
  
  // Reviews
  writeReview: { en: "Write a Review", ur: "ریویو لکھیں" },
  yourName: { en: "Your Name", ur: "آپ کا نام" },
  yourReview: { en: "Your Review", ur: "آپ کا ریویو" },
  submitReview: { en: "Submit Review", ur: "ریویو جمع کریں" },
  reviewSubmitted: { en: "Review submitted! It will appear after admin approval.", ur: "ریویو جمع ہو گیا! یہ ایڈمن کی منظوری کے بعد نظر آئے گا۔" },
  reviewFailed: { en: "Failed to submit review. Please try again.", ur: "ریویو جمع نہیں ہو سکا۔ دوبارہ کوشش کریں۔" },
  rating: { en: "Rating", ur: "درجہ بندی" },
  testimonials: { en: "Testimonials", ur: "گواہیاں" },
};

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const t = useCallback((key: string): string => {
    return translations[key]?.[language] || key;
  }, [language]);

  const dir = language === "ur" ? "rtl" : "ltr";

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
