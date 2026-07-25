"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

type Message = {
  id: number;
  text: string;
  sender: "user" | "bot";
  time: string;
};

type FAQ = {
  patterns: string[];
  response: { en: string; ur: string };
};

const faqs: FAQ[] = [
  {
    patterns: ["hi", "hello", "hey", "سلام", "ہیلو", "ہیلو"],
    response: {
      en: "Assalam-o-Alaikum! 👋 Welcome to EHN Property Solutions. How can I help you today?",
      ur: "السلام علیکم! 👋 ایلیٹ ہورائزن نیکسس پراپرٹی سولیوشنز میں خوش آمدید۔ کیا میں آپ کی کوئی مدد کر سکتا ہوں؟",
    },
  },
  {
    patterns: ["thanks", "thank you", "شکریہ", "شکریہ گا", "thankyou", "ty"],
    response: {
      en: "You're welcome! 😊 If you need any further assistance, feel free to ask.",
      ur: "آپ کا خیال رہے! 😊 اگر مزید مدد درکار ہو تو بلا جھجک پوچھیں۔",
    },
  },
  {
    patterns: ["bye", "goodbye", "خدا حافظ", "خداحافظ", "گودباائی", "see you", "cya"],
    response: {
      en: "Goodbye! May Allah bless you. 👋 Have a great day!",
      ur: "اللہ حافظ! 👋 آپ کا دن اچھا رہے!",
    },
  },
  {
    patterns: ["who is", "about owner", "about founder", "about you", "who are you", "is kaun hai", "ہوئے آپ کون ہیں"],
    response: {
      en: "We are Elite Horizon Nexus (EHN), a premier real estate company based in Lahore, Pakistan. Our founder and CEO is Haseeb Yawar Jutt. We specialize in buying, selling, and renting properties across DHA, Bahria Town, Lake City, and other premium locations.",
      ur: "ہم ایلیٹ ہورائزن نیکسس (EHN) ہیں لاہور، پاکستان کی ایک معروف رئیل اسٹیٹ کمپنی۔ ہمارے創設者 اور CEO ہاشم یور جنگ ہیں۔",
    },
  },
  {
    patterns: ["founder", "founder name", "owner", "owner name", "کون ملے", "مالک کن ہیں", "ہاشم"],
    response: {
      en: "Our founder and CEO is Haseeb Yawar Jutt. He has over 10 years of experience in the real estate industry and founded EHN with a vision to bring transparency and professionalism to Pakistan's property market.",
      ur: "ہمارے創設 اور CEO ہاشم یور جنگ ہیں۔ انہیں رئیل اسٹیٹ میں 10 سال سے زیادہ کا تجربہ ہے۔",
    },
  },
  {
    patterns: ["vision", "mission", "ہمارا مقصد", "ہمارا نظریہ", "mission kya hai", "vision kya hai"],
    response: {
      en: "Our Mission: To provide exceptional real estate services that empower clients to make informed decisions with transparency and trust. Our Vision: To become Pakistan's most reliable and innovative real estate company, setting new standards of excellence in property transactions, construction, and investment advisory.",
      ur: "ہمارا مقصد: شفافیت اور اعتماد کے ساتھ گاہکوں کو بہترین رئیل اسٹیٹ خدمات فراہم کرنا۔ ہمارا نظریہ: پاکستان کی سب سے قابل اعتماد اور آئیڈیاٹریٹیڈ رئیل اسٹیٹ کمپنی بننا۔",
    },
  },
  {
    patterns: ["services", "what services", "k services", "سروسز", "kya services", "tum kya karti ho"],
    response: {
      en: "We offer 6 main services:\n\n🏡 Buy Property – Find your dream home in prime locations\n🏢 Sell Property – Get the best market price for your property\n🔑 Rent Property – Premium rental properties for residential & commercial\n🏗️ Construction – Complete construction from grey structure to turnkey\n⚖️ Legal Advisory – Expert guidance for property documentation\n📈 Investment Consultancy – Smart investment advice for maximum ROI",
      ur: "ہم 6 بنیادی خدمات دیتے ہیں:\n\n🏡 پراپرٹی خریدنا – بہترین ٹھانوں میں آپ کا خوابوں کا گھر تلاش کریں\n🏢 پراپرٹی بیچنا – آپ کی پراپرٹی کی بہترین قیمت حاصل کریں\n🔑 کرایہ پر پراپرٹی – رہائشی اور کمرشل کیلئے پریمیپر کرایہ پراپرٹیز\n🏗️ تعمیرات – گرے سٹرکچر سے ٹرن کی پروجیکٹس تک مکمل تعمیرات\n⚖️ قانونی مشاورت – پراپرٹی دستاویزات کیلئے ماہر رہنمائی\n📈 سرمایہ کاری مشن – زیادہ سے زیادہ منافع کیلئے مشورہ",
    },
  },
  {
    patterns: ["buy property", "buying", "خرید", "خریدنا", "meri property khareedoon", "property kharido"],
    response: {
      en: "Great choice! 🏡 We have verified properties in DHA, Bahria Town, Lake City, Johar Town, Valencia Town, Wapda Town, and 11+ premium areas across Lahore. Browse our listings or tell us your requirements (area, size, budget) and we'll find the best match for you.",
      ur: "بہترین انتخاب! 🏡 ہمارے پاس DHA، بحریہ ٹاؤن، لیک سٹی، جوہر ٹاؤن، ویلنسیا ٹاؤن، واپڈا ٹاؤن اور لاہور بھر کے 11+ پریمیم علاقوں میں تصدیق شدہ پراپرٹیز موجود ہیں۔",
    },
  },
  {
    patterns: ["sell property", "selling", "بیچ", "بیچنا", "property bechna", "meri property bechna", "bechna"],
    response: {
      en: "We can help you sell your property at the best market rate! 🏢 Share your property details (location, size, type) and our team will provide a free market valuation and marketing plan. We have an extensive buyer network across Lahore.",
      ur: "ہم آپ کی پراپرٹی بہترین مارکیٹ ریٹ پر فروخت کرنے میں مدد کریں گے! 🏢 اپنی پراپرٹی کی تفصیلات شیئر کریں۔",
    },
  },
  {
    patterns: ["rent property", "renting", "کرایہ", "کرایہ پر", "rent karna", "property rent"],
    response: {
      en: "Looking for a rental property? 🔑 We have residential and commercial properties available for rent. Tell us your preferred area, size, and budget and we'll find the perfect rental for you.",
      ur: "کرایہ پر پراپرٹی تلاش کر رہے ہیں؟ 🔑 ہمارے پاس رہائشی اور کمرسل پراپرٹیز کرایہ پر دستیاب ہیں۔",
    },
  },
  {
    patterns: ["construction", "build house", "tamuraat", "ghar banao", "construction service", "gree structure", "گرے سٹرکچر"],
    response: {
      en: "We provide complete construction services — from grey structure to turnkey projects! 🏗️ Our team handles:\n• Grey structure work\n• Interior & exterior finishing\n• Kitchen & bathroom fit-out\n• Full project management\nContact us for a free consultation and quote.",
      ur: "ہم مکمل تعمیراتی خدمات دیتے ہیں — گرے سٹرکچر سے ٹرن کی پروجیکٹس تک! 🏗️",
    },
  },
  {
    patterns: ["legal", "documentation", "papers", "legal service", "قانونی", "دستاویزات", "papers ki"],
    response: {
      en: "⚖️ Our legal advisory team helps with:\n• Property documentation & transfer\n• Title verification\n• Dispute resolution\n• Contract drafting & review\n• Court-related property matters\nWe ensure all transactions are 100% legal and transparent.",
      ur: "⚖️ ہماری قانونی ٹیم دستاویزات، ٹرانسفر، ٹائٹل تصدیق اور کورٹ واقعات میں معاونت کرتی ہے۔",
    },
  },
  {
    patterns: ["dha files", "dha", "dha investing", "دھا فائلز", "دھا", "dha kharidna", "dha bechna"],
    response: {
      en: "We have DHA files available for both residential and commercial purposes! 📁\n\n🏠 Residential:\n• DHA Phase 10 — 5 & 10 Marla\n• DHA Phase 6 — 10 Marla\n• DHA Rahbar\n\n🏢 Commercial:\n• 4 Marla Commercial files\n• 8 Marla Commercial files\n\nAll files are verified and documented. Investor rates available. Contact us for current rates.",
      ur: "ہمارے پاس DHA فائلز رہائشی اور تجارتی دونوں قسم دستیاب ہیں! 📁",
    },
  },
  {
    patterns: ["dha rahbar", "dha rahbar", "رہبر", "rahbar kharidna", "rahbar"],
    response: {
      en: "DHA Rahbar is a premium investment opportunity! 🌟 We have verified files available in DHA Rahbar at competitive investor rates. DHA Rahbar is known for its strategic location and long-term appreciation potential. Contact us for current file prices and investor details.",
      ur: "DHA رہبر ایک پریمیم سرمایہ کاری موقع ہے! 🌟",
    },
  },
  {
    patterns: ["dha phase 10", "dha phase 6", "dha phase", "dha khol", "phase 10", "phase 6", "ڈی ایچ اے فیز"],
    response: {
      en: "DHA Phase 10 and Phase 6 are among our most popular locations! 🏘️ DHA Phase 10 offers 5 Marla and 10 Marla residential files. DHA Phase 6 has 10 Marla properties available. Both phases are well-developed with excellent amenities. Investor rates available on request.",
      ur: "ڈی ایچ اے فیز 10 اور فیز 6 ہمارے سب سے مقبول مقامات میں سے ہیں! 🏘️",
    },
  },
  {
    patterns: ["bahria town", "bahu town", "بحریہ ٹاؤن", "bahria kharidna", "bahria files", "bahu town property"],
    response: {
      en: "Bahria Town is one of Lahore's top real estate destinations! 🏗️ We have properties and files available in Bahria Town (Phases 1-8). From residential plots and houses to commercial properties — all verified and documented. Contact us for current rates and availability.",
      ur: "بحریہ ٹاؤن لاہور کے سب سے اوپری رئیل اسٹیٹ گنراجوں میں سے ایک ہے! 🏗️",
    },
  },
  {
    patterns: ["lake city", "lake city property", "لیک سٹی", "lake city kharidna"],
    response: {
      en: "Lake City is a premium residential and commercial destination! 🌊 We have verified properties and plots available in Lake City, including residential homes, commercial buildings, and plots. All properties are documented and legally clear. Invest with confidence!",
      ur: "لیک سٹی ایک پریمیم رہائشی اور تجارتی گنراجوں ہیں! 🌊",
    },
  },
  {
    patterns: ["johar town", "Johar Town", "جوہر ٹاؤن"],
    response: {
      en: "Johar Town is a vibrant and developing locality in Lahore! 🌆 We have properties available for sale, purchase, and rent in Johar Town. It offers excellent connectivity and growing infrastructure. Contact us for available listings.",
      ur: "جوہر ٹاؤن لاہور کی ایک سرگرم اور ترقی پزیر پڑواد ہے! 🌆",
    },
  },
  {
    patterns: ["valencia town", "valencia", "ویلنسیا ٹاؤن", "valencia property"],
    response: {
      en: "Valencia Town is a sought-after residential area! 🏡 We have verified properties available for sale and purchase in Valencia Town. It's known for its well-planned infrastructure and peaceful environment. Check our current listings!",
      ur: "ویلنسیا ٹاؤن ایک مقبول رہائشی علاقہ ہے! 🏡",
    },
  },
  {
    patterns: ["wapda town", "wapda", "واپڈا ٹاؤن", "wapda property"],
    response: {
      en: "Wapda Town is a well-established residential area in Lahore! 🏘️ We have properties available for sale and purchase in Wapda Town. It offers affordable housing with good amenities. Contact us for current listings and rates.",
      ur: "واپڈا ٹاؤن لاہور کا ایک مستحکم رہائشی علاقہ ہے! 🏘️",
    },
  },
  {
    patterns: ["tariq garden", "tariq", "طارق گارڈن", "tariq garden property"],
    response: {
      en: "Tariq Garden is a peaceful and affordable residential area! 🌿 We have verified properties available for sale in Tariq Garden. It's ideal for families looking for quality housing at reasonable prices. Contact us for available options.",
      ur: "طارق گارڈن ایک امن و آرام بھری قیمتوں پر رہائشی پڑواد ہے! 🌿",
    },
  },
  {
    patterns: ["nfc", "national finance centre", "نیشنل فننس سینٹر", "nfc kharidna"],
    response: {
      en: "NFC (National Finance Centre) is a premium commercial and residential area! 🏛️ We have properties and commercial files available in NFC. It's strategically located with excellent connectivity to main routes like M-2 motorway. Contact us for details.",
      ur: "این ایف سی (نیشنل فننس سینٹر) ایک پریمیم تجارتی اور رہائشی علاقہ ہے! 🏛️",
    },
  },
  {
    patterns: ["uet", "university of engineering", "یو ای ٹی", "uet area", "engineers town"],
    response: {
      en: "UET and Engineer Town area is a well-connected locality! 🎓 We have properties available in UET and surrounding areas. It's a strategic location near major landmarks with growing real estate value. Contact us for available listings.",
      ur: "یو ای ٹی اور انجینئر ٹاؤن ایک اچھی منسلک پڑواد ہے! 🎓",
    },
  },
  {
    patterns: ["audit and accounts", "audit", "ایڈٹ اور اکاؤنٹس", "audit area property"],
    response: {
      en: "Audit and Accounts area is a prime commercial location in Lahore! 📊 We have commercial properties and files available in this area. It's a hub for businesses and offers excellent investment potential. Contact us for more details.",
      ur: "ایڈٹ اور اکاؤنٹس ایک پریمیم تجارتی مقام ہے! 📊",
    },
  },
  {
    patterns: ["muhafiz town", "muhafiz", "محافظ ٹاؤن", "muhafiz town property"],
    response: {
      en: "Muhafiz Town is a developing residential area with great potential! 🛡️ We have verified properties available for sale in Muhafiz Town. It's gaining popularity due to its affordable prices and growing infrastructure. Contact us for listings.",
      ur: "محمیف ٹاؤن ایک ترقی پزیر رہائشی علاقہ ہے! 🛡️",
    },
  },
  {
    patterns: ["nasheman iqbal", "nasheman", "نشیمان اقبال", "nasheman property"],
    response: {
      en: "Nasheman Iqbal is a well-known residential area in Lahore! 🕌 We have verified properties available for sale and rent in Nasheman Iqbal. Contact us for current listings and pricing.",
      ur: "نشیمان اقبال لاہور کا ایک مقبول رہائشی علاقہ ہے! 🕌",
    },
  },
  {
    patterns: ["engineer town", "engineer", "انجینئر ٹاؤن", "engineer town property", "nasheman iqbal engineer"],
    response: {
      en: "Engineer Town is a reliable residential area with good connectivity! ⚙️ We have properties available for sale and purchase in Engineer Town. It's a preferred choice for families and investors alike. Contact us for available options & prices.",
      ur: "انجینئر ٹاؤن ایک قابل اعتماد رہائشی علاقہ ہے! ⚙️",
    },
  },
  {
    patterns: ["price", "rate", "kitna", "کتنے", "کیمتا ہے", "rate kya hai", "kya bech sakte ho", "kitna bech sakte ho", "market value", "market price"],
    response: {
      en: "Property prices vary based on location, size, and type. 📊 We provide current market rates for all our listings. Contact us with your specific requirements and our team will give you a free market valuation and the best available options.",
      ur: "پرائپرٹی کی قیمت مقام، سائز اور قسم کے مطابق مختلف ہوتی ہے۔ 📊",
    },
  },
  {
    patterns: ["payment", " installments", "اقساط", "قسط پر", "payment plan", " EMI", "how to pay", "kese khirein"],
    response: {
      en: "We offer flexible payment options! 💰 Our properties are available with:\n• Full payment option\n• Installment plans over 6-36 months\n• Bank financing assistance\n• Owner financing in some cases\nContact us for specific payment plans on our available properties.",
      ur: "ہم لچک دار ادائیگی کے اختیارات دیتے ہیں! 💰",
    },
  },
  {
    patterns: ["booking", "reserve", "book", "برکھ", "reserve property", "property reserve karna", "provisional booking", "provisional"],
    response: {
      en: "You can book a property with us! 📋 To reserve a property:\n1. Contact us via WhatsApp or our website\n2. Share your preferred property details\n3. Make the initial booking amount\n4. Our team handles all documentation\nBooking amounts are refundable if the deal doesn't go through.",
      ur: "آپ ہمارے ساتھ پرائپرٹی بک کر سکتے ہیں! 📋",
    },
  },
  {
    patterns: ["appointment", "appointment book", "کتاب میں", "meeting", "meeting karein", "appointment karna", "book appointment", "consultation", "مشاورت"],
    response: {
      en: "You can book an appointment with our team! 📅\n\n👉 Visit our website and click 'Book Appointment'\n👉 Or WhatsApp us at +92 333 4818866\n👉 We offer in-person, video, and phone consultations\n\nOur team will reach out to schedule a convenient time for you.",
      ur: "آپ ہماری ٹیم سے اپوائنٹمنٹ بک کر سکتے ہیں! 📅",
    },
  },
  {
    patterns: ["contact us", "reach us", "call", "call us", "contact", "contact karein", "contact karo", "نمائندہ سے رابطہ", "رقبہ"],
    response: {
      en: "📞 You can reach us through:\n\nWhatsApp: +92 333 4818866\nPhone: +92 333 4818866\nEmail: elitehorizonnexus@gmail.com\nLocation: DHA Phase 5, Lahore, Pakistan\n\n👉 Or visit our website and use the live chat 💬\n👉 Or WhatsApp us directly at +92 333 4818866",
      ur: "📞 آپ ہم سے رابطہ کر سکتے ہیں:\n\nواٹس ایپ: +92 333 4818866\nفون: +92 333 4818866\nای میل: elitehorizonnexus@gmail.com\nپتہ: DHA فیز 5، لاہور، پاکستان",
    },
  },
  {
    patterns: ["location", "headquarters", "office address", "ہماری دفتر", "کہاں ہو", "کہاں واقع ہے", "office kahan hai"],
    response: {
      en: "Our headquarters is located at:\n📍 DHA Phase 5, Lahore, Pakistan\n\nWe serve clients across all areas of Lahore including DHA, Bahria Town, Lake City, Johar Town, Valencia Town, Wapda Town, and 11+ premium locations.",
      ur: "ہمارا مرکزی دفتر DHA فیز 5، لاہور، پاکستان میں واقع ہے 📍",
    },
  },
  {
    patterns: ["whatsapp", "whatsapp number", "whatsapp karein", "0333", "+92 333", "whatsapp link", "watsapp", "watsapp number"],
    response: {
      en: "📱 WhatsApp us anytime at +92 333 4818866\n\n💬 We're available for:\n• Property inquiries\n• Booking appointments\n• Legal consultations\n• Price negotiations\n\nJust send us a message and our team will respond promptly!",
      ur: "📱 کسی بھی وقت +92 333 4818866 پر بھیجیں 💬",
    },
  },
  {
    patterns: ["gallery", "pics", "photos", "photos kahan", "gallery link", "گیلری", "تصاویر", "صورتیں", "کیتھر"],
    response: {
      en: "We're currently updating our gallery! 📸 For now, you can visit our website and check out our featured properties, DHA files, and services. Follow our Facebook page for regular updates on our projects and completed work.",
      ur: "ہم اپنی گیلری اپڈیٹ کر رہے ہیں! 📸",
    },
  },
  {
    patterns: ["experience", "experience kya hai", "کتنے سال کا تجربہ", "kitne saal", "experience kaisa hai", "trustworthy", "honest"],
    response: {
      en: "✅ With 10+ years of experience in the real estate industry, EHN has:\n• Sold 250+ properties\n• Served 500+ happy clients\n• Built a reputation for trust and transparency\n\nOur founder Haseeb Yawar Jutt leads the team with deep market knowledge and a commitment to ethical practices.",
      ur: "✅ 10+ سال کے تجربہ کے ساتھ EHN نے 250+ پراپرٹیز فروخت کی ہیں اور 500+ خوش عمل گاہکوں کی پیش رفت کی ہے۔",
    },
  },
  {
    patterns: ["verified", "trust", "trustworthy", "verified properties", "کیا پراپرٹیز تصدیق شدہ ہیں", "safe", "کیا محفوظ ہے"],
    response: {
      en: "🔒 At EHN, we guarantee 100% verified and documented properties!\n\n✅ All properties are legally clear\n✅ Proper documentation in place\n✅ No hidden charges\n✅ Transparent deal structure\n✅ 10+ years of trusted service\n\nYour investment is in safe hands with EHN.",
      ur: "🔒 ایچ این میں ہم 100% تصدیق شدہ اور دستاویزات شدہ پراپرٹیز کی ضمانت دیتے ہیں! 🤝",
    },
  },
  {
    patterns: ["investment", "invest karna", "سرمایہ کاری", "investment kyun", "roi", "return", "kitna return", "iska faida", "profit", "investment kharidna"],
    response: {
      en: "📈 EHN offers smart investment guidance! Our investment consultancy helps you:\n• Find high-ROI properties in DHA, Bahria Town, Lake City\n• Understand market trends and growth potential\n• Get expert advice on buying vs renting\n• Access premium locations at competitive prices\n\nLahore's real estate market is growing — invest wisely with EHN!",
      ur: "📈 ایچ این ذیعی سرمایہ کاری مشورہ دیتے ہیں! DHA و بحریہ ٹاؤن میں زیادہ واپسی والی جائیدادیں تلاش کریں۔",
    },
  },
  {
    patterns: ["dha files prices", "dha file rate", "dha file kitne", "dha files available", "dha files price list", "dha rate"],
    response: {
      en: "📁 Our DHA Files pricing:\n\n🏠 Residential:\n• 5 Marla DHA Phase 10 files\n• 10 Marla DHA Phase 10 files\n• 1 Kanal DHA Phase 6 files\n• 2 Kanal premium files\n\n🏢 Commercial:\n• 4 Marla Commercial files\n• 8 Marla Commercial files\n\nAll files are verified and documented. Investor rates available. Contact +92 333 4818866 for current rates!",
      ur: "📁 ہماری DHA فائلز کی قیمتیں:\n🏠 رہائشی\n🏢 تجارتی",
    },
  },
  {
    patterns: ["review", "reviews", "testimonials", "clients feedback", "ریویو", "تبصیح", "feedback", "review kaise karein", "review dena", "review submit karna", "write a review"],
    response: {
      en: "We value our clients' feedback! ⭐ You can:\n• Write a review on our homepage (click 'Write a Review')\n• Share your experience on WhatsApp\n• Leave feedback via our contact form\n\nYour reviews help us grow and serve more clients better!",
      ur: "ہم اپنے گاہکوں کی تبصیر کو قدر کرتے ہیں! ⭐",
    },
  },
  {
    patterns: ["how to buy", "buying process", "buy karna", "purchase process", "kitne steps", "process", "kase kharidain", "steps", "buy property ka tareeqa"],
    response: {
      en: "🛒 Our Buying Process is simple and transparent:\n\n1️⃣ Browse properties on our website or contact us\n2️⃣ Select your preferred property\n3️⃣ Make a provisional booking with a small deposit\n4️⃣ Our legal team handles documentation & verification\n5️⃣ Complete the sale/purchase agreement\n6️⃣ Property transfer & handover\n\nWe guide you through every step!",
      ur: "🛒 ہمارا خریداری کا عمل سادہ اور شفاف ہے:\n1️⃣ پراپرٹیز دیکھیں\n2️⃣ منتخب کریں\n3️⃣ بکنگ اپوائنٹمنٹ بنوائیں\n4️⃣ دستاویزات مکمل کریں\n5️⃣ سودے پر قرارداد لکھیں\n6️⃺ ٹرانسفر اور ہینڈ اوور",
    },
  },
  {
    patterns: ["how to sell", "selling process", "sell karna", "bechna process", "sell property ka tareeqa", "kya bech سکتے ہیں", "iska price batao"],
    response: {
      en: "📈 Selling Process with EHN:\n\n1️⃣ Contact us with your property details (location, size, type)\n2️⃣ Our team provides a free market valuation\n3️⃣ List your property with professional photos & description\n4️⃣ We market to our 500+ buyer network\n5️⃣ Negotiate the best deal for you\n6️⃣ Handle all documentation & transfer\n\nLet us help you get the best price for your property!",
      ur: "📈 ایچ این کے ساتھ فروخت کا عمل:\n1️⃣ تفصیلات بھیجیں\n2️⃣ مفت مارکیٹ ویلیویشن\n3️⃣ پراپرٹی درج کریں\n4️⃣ مارکیٹنگ",
    },
  },
  {
    patterns: ["payment methods", "how to pay", "kese tika karein", "payment options", "card payment", "bank transfer", "installment", "قسط", "اقساط", "bank", "نقدی"],
    response: {
      en: "💰 We accept multiple payment methods:\n• Bank Transfer (all major banks)\n• Cash (in person at our DHA office)\n• Installment Plans (flexible terms)\n• Online Payment (facilitation provided)\n\nFor specific properties, contact us to discuss the best payment option for your budget.",
      ur: "💰 ہم کئی ادائیگی کے طریقے قبول کرتے ہیں:\n• بینک ٹرانسفر\n• نقدی\n• اقساط\n• آن لائن ادائیگی",
    },
  },
  {
    patterns: ["documentation", "documents needed", "kya documents chahiye", "papers", "legal papers", "required papers", "document requirements", "kitne papers"],
    response: {
      en: "📋 Required Documents for Property Purchase:\n\n• CNIC copy of buyer & seller\n• Property title deed\n• Previous transaction records\n• NOC (if applicable)\n• Encroachment certificate\n• Tax receipts (if any)\n\nOur legal team guides you through the entire documentation process — no need to worry!",
      ur: "📋 پراپرٹی خریداری کے لیے درکار دستاویزات:\n• CNIC کاپی\n• پراپرٹی ٹائٹل ڈیڈ\n• پچھلے سودے کے رکارڈ",
    },
  },
  {
    patterns: ["transfer", "property transfer", "mutation", "echi ka naam", "property transfer karna", "name change property", "mutation karna", "echi"],
    response: {
      en: "🔄 We handle complete property transfer & mutation! Our team manages:\n• Land registry submission\n• Mutation/echi process (FBR updated)\n• Title transfer to new owner's name\n• All legal documentation\n\nAverage transfer time: 2-4 weeks depending on the area and process.",
      ur: "🔑 ہم مکمل پراپرٹی ٹرانسفر تھی محالت کا انتظام کرتے ہیں! 📋",
    },
  },
  {
    patterns: ["commercial property", "commercial", "shop", "office", "shop for sale", "commercial kharidna", "commercial bechna", "ملکیٹ", "تجارتی پراپرٹی"],
    response: {
      en: "🏢 We deal in both residential and commercial properties!\n\nOur Commercial Offerings:\n• Shops on main boulevards\n• Office spaces in business districts\n• Commercial plots in DHA, NFC, etc.\n• Warehouse and industrial properties\n• Commercial DHA files (4 Marla, 8 Marla)\n\nCommercial properties offer great ROI potential. Contact us for current listings!",
      ur: "🏢 ہم رہائشی اور تجارتی دونوں پراپرٹیز کا سودا کرتے ہیں! 🏢",
    },
  },
  {
    patterns: ["investor", "investor files", "investor property", "investor rate", "مستثمر", "سرمایہ کار", "investor files kharidna", "dha files investor price", "investor files price", "investor kaise kharidein"],
    response: {
      en: "📈 Investor Files Available at Competitive Rates!\n\n🏠 Residential Investor Files:\n• DHA Phase 10 — 5 & 10 Marla\n• DHA Phase 6 — 10 Marla\n\n🏢 Commercial Investor Files:\n• DHA Commercial — 4 Marla\n• DHA Commercial — 8 Marla\n\nAll investor files are fully verified and documented. Contact +92 333 4818866 to get current rates!",
      ur: "📈 سرمایہ کار فائلز موجود ہیں! 📈\n🏠 رہائشی فائلز\n🏢 تجارتی فائلز\n\nتمام فائلز مکمل طور پر تصدیق شدہ ہیں۔",
    },
  },
  {
    patterns: ["dha phase 10 files price", "dha phase 10 rate", "dha 10 price", "dha 10 kitne", "dha phase 10 kitne", "phase 10 price", "5 marla dha", "10 marla dha", "dha 5 marla", "dha 10 marla", "five marla dha", "ten marla dha"],
    response: {
      en: "🏠 DHA Phase 10 Files:\n• 5 Marla Residential — Investor rates available\n• 10 Marla Residential — Investor rates available\n\nAll files are verified, documented, and ready for transfer. Contact us for current pricing and investor details:\n📱 WhatsApp: +92 333 4818866",
      ur: "🏠 DHA فیز 10 فائلز:\n• 5 مارلا رہائشی\n• 10 مارلا رہائشی\n\nتمام فائلز تصدیق شدہ ہیں۔ +92 333 4818866 پر رابطہ کریں",
    },
  },
  {
    patterns: ["dha phase 6", "dha phase 6 price", "dha 6", "dha 6 files", "dha phase 6 price", "1 kanal dha", "1 kanal price", "one kanal", "dha 1 kanal"],
    response: {
      en: "🏠 DHA Phase 6 & Lake City Properties:\n• 10 Marla residential properties\n• 1 Kanal premium plots & houses\n• All properties are fully documented\n\nThese are highly priced due to premium location and growing demand. WhatsApp us at +92 333 4818866 for latest rates!",
      ur: "🏠 DHA فیز 6 اور لیک سٹی پراپرٹیز:\n• 10 مارلا رہائشی\n• 1 کینال پریمیم\n\nتمام دستاویزات مکمل ہیں۔ WhatsApp: +92 333 48188866",
    },
  },
  {
    patterns: ["commercial file price", "commercial dha price", "4 marla commercial", "8 marla commercial", "commercial file rate", "dha commercial rate", "5 marla commercial", "shop file"],
    response: {
      en: "🏢 Commercial DHA Files:\n• 4 Marla Commercial — DHA Phase 10 (available at investor rates)\n• 8 Marla Commercial — DHA Phase 10 (available at investor rates)\n\nCommercial files offer excellent ROI for investors and business owners. Contact +92 333 4818866 for current pricing!",
      ur: "🏢 تجارتی DHA فائلز:\n• 4 مارلا تجارتی\n• 8 مارلا تجارتی\n\nسرمایہ کاری کے لیے بہترین انٹرٹ ریٹس۔",
    },
  },
  {
    patterns: ["available", "properties available", "abhi kya available", "kitni properties hain", "kahan available", "kis area mein available", "kahan mil sakti hai", "currently available", "in stock"],
    response: {
      en: "📋 Current Availability:\n\nWe have properties and files available across:\n• DHA Phases 5, 6, 7, 8, 10\n• Bahria Town (Phases 1-8)\n• Lake City\n• Johar Town\n• Valencia Town\n• Wapda Town\n• And 5+ more premium areas\n\nFor real-time availability, contact us on WhatsApp at +92 333 4818866!",
      ur: "📋 موجودہ پراپرٹیز:\n• DHA فیزز 5، 6، 7، 8، 10\n• بحریہ ٹاؤن\n• لیک سٹی\n• جوہر ٹاؤن\n• ویلنسیا ٹاؤن\n• واپڈا ٹاؤن\n\nریئل ٹائم درستگی کیلئے WhatsApp: +92 333 4818866",
    },
  },
  {
    patterns: ["plot", "plot size", "plot price", "plot rate", "plot kharidna", "plot bechna", "پلاٹ", "plot kitne", "marka plot", "five marla plot", "ten marla plot", "one kanal plot", "1 kanal plot", "marla plot"],
    response: {
      en: "🏗️ We deal in plots of all sizes across Lahore!\n\nAvailable Plot Types:\n• 3 Marla residential plots\n• 5 Marla residential plots\n• 7 Marla residential plots\n• 10 Marla residential plots\n• 1 Kanal premium plots\n• 2 Kanal exclusive plots\n• Commercial plots (4 Marla, 8 Marla)\n\nContact us for current plot prices and locations!",
      ur: "🏗️ ہم لاہور بھر میں تمام سائز کے پلاٹس کا سودا کرتے ہیں!\n• 3 مارلا، 5 مارلا، 7 مارلا، 10 مارلا، 1 کینال، 2 کینال پلاٹس\n• تجارتی پلاٹس\n\nفی الحال قیمتوں کیلئے WhatsApp کریں!",
    },
  },
  {
    patterns: ["dha phase 7", "dha 7", "phase 7", "dha phase 7 price", "dha phase 7 files", "7 marla dha", "dha phase 7 khanewal"],
    response: {
      en: "DHA Phase 7 (Khanewal) is a highly sought-after location! 🏘️ We have verified files available in DHA Phase 7. It's an excellent investment with strong appreciation potential. Contact us for current rates and availability at +92 333 4818866.",
      ur: "DHA فیز 7 (خانیوال) ایک مقبول مقام ہے! 🏘️",
    },
  },
  {
    patterns: ["dha phase 8", "dha 8", "phase 8", "dha phase 8 price", "dha phase 8 files", "dha phase 8 files"],
    response: {
      en: "DHA Phase 8 is another premium option! 🏘️ We have files available in DHA Phase 8 at competitive investor rates. For current pricing and availability, WhatsApp us at +92 333 4818866.",
      ur: "DHA فیز 8 ایک اور پریمیم آپشن ہے! 🏘️",
    },
  },
  {
    patterns: ["dha phase 5", "dha 5", "phase 5", "dha phase 5 price", "dha phase 5 files"],
    response: {
      en: "DHA Phase 5 is our headquarters location! 🏢 We have commercial and residential files available in DHA Phase 5. As our base, these properties are well-connected and fully documented. Contact us today!",
      ur: "DHA فیز 5 ہمارا دفتر مقام ہے! 🏢",
    },
  },
  {
    patterns: ["dha phase 9", "dha 9", "phase 9", "dha phase 9 price", "dha phase 9 files"],
    response: {
      en: "DHA Phase 9 is on the rise! 📈 We have files available in DHA Phase 9. It offers great potential for long-term investment. Contact +92 333 4818866 for current rates!",
      ur: "DHA فیز 9 ابھڑ رہی ہے! 📈",
    },
  },
  {
    patterns: ["dha phase 1", "dha 1", "phase 1", "dha phase 1 price", "dha phase 1 files", "dha 1"],
    response: {
      en: "DHA Phase 1 is a well-established premium area! 🏠 We may have resale properties and files in DHA Phase 1. Contact us at +92 333 4818866 for current availability and best prices.",
      ur: "DHA فیز 1 ایک قائم پریمیم علاقہ ہے! 🏠",
    },
  },
  {
    patterns: ["dha phase 2", "dha 2", "phase 2", "dha phase 2 price", "dha phase 2 files", "dha 2"],
    response: {
      en: "DHA Phase 2 is a prime residential area! 🏘️ We can help you find resale and investment properties in DHA Phase 2. Contact +92 333 4818866 for details!",
      ur: "DHA فیز 2 ایک پریمیم رہائشی علاقہ ہے! 🏘️",
    },
  },
  {
    patterns: ["dha phase 3", "dha 3", "phase 3", "dha phase 3 price", "dha phase 3 files", "dha 3"],
    response: {
      en: "DHA Phase 3 is another solid investment option! 🏠 We can assist you with properties and files in DHA Phase 3. WhatsApp +92 333 4818866 for the latest rates!",
      ur: "DHA فیز 3 دوسرا مضبوط سرمایہ کاری آپشن ہے! 🏠",
    },
  },
  {
    patterns: ["dha phase 4", "dha 4", "phase 4", "dha phase 4 price", "dha phase 4 files", "dha 4"],
    response: {
      en: "DHA Phase 4 is developing rapidly! 📈 We can help you with properties and files in DHA Phase 4. Contact +92 333 4818866 for current availability!",
      ur: "DHA فیز 4 تیزی سے ترقی کر رہی ہے! 📈",
    },
  },
  {
    patterns: ["bahria town phase", "bahria phase", "bahu phase", "bahu 1", "bahu 2", "bahu 3", "bahu 5", "bahu 6", "bahu 7", "bahu 8", "بحریہ فیز"],
    response: {
      en: "We deal in all Bahria Town phases! 🏗️\n• Bahria Town Phases 1-8 are covered\n• Files, plots, and built properties available\n• Investor rates on select properties\n\nWhatsApp +92 333 4818866 for phase-specific pricing and availability!",
      ur: "ہم تمام بحریہ ٹاؤن فیزز کا کام کرتے ہیں! 🏗️\n• فیزز 1-8\n• فائلز، پلاٹس، بنی پراپرٹیز\n• مخصوص سرمایہ کاری کی قیمتیں",
    },
  },
  {
    patterns: ["office space", "office rent", "office for sale", "office kharidna", "office lease", "commercial office", "دفتر", "commerciel office", "office karna"],
    response: {
      en: "🏢 Office Spaces Available!\n\nWe offer:\n• Office spaces in DHA, Bahria Town, NFC\n• Small cabins to large floor plans\n• Both rental and purchase options\n• Furnished and unfurnished availability\n\nContact +92 333 4818866 for office space listings!",
      ur: "🏢 دفتر جگہ دستیاب ہیں!\n• DHA، بحریہ ٹاؤن، این ایف سی میں\n• چھوٹی دفاتر سے بڑی فلور پلان\n• کرایہ اور خرید دونوں",
    },
  },
  {
    patterns: ["shop for rent", "shop karna", "shop available", "commercial shop", "shop پر", "shop kharidna", "shop kholna", "دکان", "shop rate", "shop price"],
    response: {
      en: "🏪 Shop Spaces Available!\n\nWe have:\n• Commercial shops on main boulevards\n• Shops in DHA, Bahria Town, Johar Town\n• Both rental and purchase available\n• All spaces are in prime locations\n\nWhatsApp +92 333 4818866 for current listings and rates!",
      ur: "🏪 دکان جگہ دستیاب ہیں!\n• مین بولیوڈ پر تجارتی دکان\n• DHA، بحریہ ٹاؤن، جوہر ٹاؤن میں\n• کرایہ اور خرید دونوں",
    },
  },
  {
    patterns: ["factory", "warehouse", "industrial", "godown", "warehouse karna", "factory space", "کارخانہ", "گوڈاؤن", "انڈسٹریل پراپرٹی", "industrial property"],
    response: {
      en: "🏭 Industrial & Warehouse Properties!\n\nWe offer:\n• Factory spaces in approved industrial zones\n• Warehouse properties\n• Godown & storage units\n• Land for industrial purposes\n\nPerfect for investors and business owners. Contact +92 333 4818866 for details!",
      ur: "🏭 صنعتی اور گوڈاؤن پراپرٹیز!\n• صنعتی زونز میں فیکٹری\n• گوڈاؤن\n• سٹورج یونٹس\nکراپ فار انویسٹرز اور بسنس آونرز",
    },
  },
  {
    patterns: ["property tax", "fbr", "tax", "fbr property", "property ka tax", "tax kyun lagta hai", "fbr registration", "ایف بی آر", "فیڈرل ریوینیو بورڈ", "property registration", "property registration karna"],
    response: {
      en: "📋 Property Tax & FBR Registration:\n\n• FBR registration for property ownership (echi/mutation)\n• Tax receipts and records assistance\n• Property tax assessment guidance\n• Capital gains tax for property sales\n• Import duties on foreign properties\n\nOur legal team handles all FBR and tax documentation!",
      ur: "📋 پراپرٹی ٹیکس اور ایف بی آر رجسٹریشن:\n• ایف بی آر رجسٹریشن\n• ٹیکس رکارڈز\n• ایف بی آر اور ٹیکس دستاویزات",
    },
  },
  {
    patterns: ["loan", "home loan", "mortgage", "bank loan", "loan karna", "propert ki lain", "property loan", "bank se贷款", "این ایف پی", "financing", "property financing", "بنک لون", "home loan karna"],
    response: {
      en: "🏦 Property Financing Assistance:\n\nWe help with:\n• Bank mortgage loans for property purchase\n• Home loan documentation\n• Bank financing facilitation\n• Installment-based property plans\n• Owner financing options (where available)\n\nContact us to discuss financing options!",
      ur: "🏦 پراپرٹی فنینسنگ فراہمی:\n• بینک مورٹگیج لان\n• لین دار اپنے دیار کیلئے\n• فیسٹیکیشن\n• اقساط پر پراپرٹی پلان",
    },
  },
  {
    patterns: ["property type", "residential vs commercial", "residential", "commercial difference", "kis type ki property", "which type", "residential commercial", "مقامیت خلاف", "پراپرٹی کی قسم"],
    response: {
      en: "🏠 vs 🏢 Residential vs Commercial:\n\nResidential: Houses, plots, homes for living\nCommercial: Shops, offices, warehouses, business spaces\n\nEach has different ROI potential. Residential is safer & stable. Commercial offers higher returns but more risk. We recommend consulting our investment team before deciding!",
      ur: "🏠 رہائشی — گھر، پلاٹس، گھر رہائش کے لیے\n🏢 تجارتی — دکان دفاتر گوڈاؤن\nہر ایک کا مختلف ROI ہے۔",
    },
  },
  {
    patterns: ["5 marla", "10 marla", "7 marla", "3 marla", "12 marla", "marla size", "marla kharidna", "marla property", "marla rate", "kahan 5 marla mil sakti hai", "jahan 10 marla available"],
    response: {
      en: "📐 Properties by Marla Size:\n\n🟢 3 Marla — Entry-level residential\n🟢 5 Marla — Most popular for families\n🟢 7 Marla — Mid-size premium homes\n🟢 10 Marla — Large family homes\n🟢 1 Kanal — Premium exclusive properties\n🟢 2 Kanal — Estate-class properties\n\nWhatsApp +92 333 4818866 for pricing by size!",
      ur: "📐 سائز کے حساب سے پراپرٹیز:\n• 3 مارلا، 5 مارلا، 7 مارلا، 10 مارلا، 1 کینال، 2 کینال\nWhatsApp: +92 333 4818866",
    },
  },
  {
    patterns: ["turnkey", "turnkey project", "turnkey karna", "ready to move", "ready to live", "ready property", "fully constructed", "fully built", "move in ready"],
    response: {
      en: "🏗️ Turnkey Projects Available!\n\nWe offer ready-to-move-in properties that are fully constructed and furnished. No need to worry about construction — just pick up the keys and move in!\n\nContact +92 333 4818866 for current turnkey property listings.",
      ur: "🏗️ ٹرن کی پروجیکٹس دستیاب ہیں!\nمکمل تعمیر شدہ",
    },
  },
  {
    patterns: ["grey structure", "grey structure karna", "gree structure", "گرے سٹرکچر", "construction cost", "construction rate", "construction per marla", "ghar bani", "ghar ka kharida", "construction karna", "kitna kharcha"],
    response: {
      en: "🏗️ Grey Structure Construction:\n\nWe build quality grey structures at competitive rates:\n• 3.5 to 5 marla per square ft\n• All construction materials included\n• Supervision by experienced engineers\n• On-time delivery\n\nGet a free construction cost estimation today!",
      ur: "🏗️ گرے سٹرکچر تعمیرات:\n• پر مربع فٹ 3.5 سے 5 مارلا\n• تمام مواد شامل\n• تجربہ کار انجینئر کی نگرانی\n• وقت پر ڈیلیوری\n\nآزاد تخمینہ حاصل کریں!",
    },
  },
  {
    patterns: ["interior", "interior design", "interior karna", "interior decoration", "ڈیکوریشن", "گھر سجانا", "house furnishing", "mobel", "furniture", "house design karna"],
    response: {
      en: "🏠 Interior Design & Furnishing Services:\n\n• Full interior design consultation\n• Kitchen & bathroom fit-out\n• Custom furniture & fixtures\n• Interior decoration\n• Home staging for sale\n\nElevate your property with professional interior design!",
      ur: "🏠 انٹیریر ڈیزائن:\n• کچنا اور باتھروم\n• مخصوص فرنیچر\n• انٹیریر ڈیکوریشن",
    },
  },
  {
    patterns: ["property valuation", "market value", "free valuation", "estate agent", "property agent", "property agent karna", "property ka market price"],
    response: {
      en: "📊 Free Property Valuation!\n\nOur agents provide:\n• Current market value assessment\n• Comparable property analysis\n• Investment opportunity reports\n• Rental yield estimates\n\nGet a free professional property valuation today!",
      ur: "📊 مفت پراپرٹی ویلیویشن!\n• مارکیٹ ویلیو ایسیسمنٹ\n• مقابلہ پراپرٹی تجزیہ",
    },
  },
  {
    patterns: ["location", "best area", "best area to invest", "best location", "koi acha area", "best area for investment", "best area to buy", "area kaise choose karein", "best area Lahore"],
    response: {
      en: "📍 Best Areas for Investment in Lahore:\n\n🏆 Top 5:\n1. DHA — Highest appreciation potential\n2. Bahria Town — Rapidly developing\n3. Lake City — Premium residential\n4. Johar Town — Growing infrastructure\n5. NFC — Commercial hub\n\nContact us +92 333 4818866 for area-specific guidance!",
      ur: "📍 سرمایہ کاری کےلیے بہترین علاقے لاہور میں:\n۱ ڈی ایچ اے ۲ بحریہ ٹاؤن ۳ لیک سٹی ۴ جوہر ٹاؤن ۵ این ایف سی",
    },
  },
  {
    patterns: ["dha files types", "dha file types", "commercial vs residential dha", "dha residential file", "dha commercial file", "dha file kya hoti hai", "dha kaise kharidein"],
    response: {
      en: "📁 DHA File Types Available:\n\n🏠 Residential Files:\n• 5 Marla — DHA Phase 10\n• 10 Marla — DHA Phase 10\n• 1 Kanal — DHA Phase 6\n• 2 Kanal — Premium locations\n\n🏢 Commercial Files:\n• 4 Marla Commercial — Investor rates\n• 8 Marla Commercial — Investor rates\n\nAll fully verified & documented!",
      ur: "📁 DHA فائلز کی قسمیں:\n🏠 رہائشی — 5 مارلا، 10 مارلا، 1 کینال\n🏢 تجارتی — 4 مارلا، 8 مارلا",
    },
  },
  {
    patterns: ["timing", "working hours", "office hours", "kahan pe kaam karte ho", "jab miltay ho", "available time", "when available", "open karte ho", "timing kya hai", "timing kya karti hai", "office time", "office hours kya hain", "jabhi chahiye contact karun"],
    response: {
      en: "🕐 We are available:\n\n• Monday — Saturday: 9:00 AM — 7:00 PM\n• Sunday: 10:00 AM — 4:00 PM\n• WhatsApp: 24/7 for urgent queries\n\nVisit us at DHA Phase 5, Lahore or contact anytime!\n📞 +92 333 4818866",
      ur: "🕐 ہم دستیاب ہیں:\n• سے جمعہ: 9AM — 7PM\n• اتوار: 10AM — 4PM\n• واٹس ایپ: 24/7 سروتے پر",
    },
  },
  {
    patterns: ["guarantee", "guarantee kya hai", "money back", "money back guarantee", "risk free", "safe investment kya", "gaurantee", "safe kya", "safe hai kya"],
    response: {
      en: "🔒 EHN Guarantee:\n\n✅ 100% verified & documented properties\n✅ No hidden charges\n✅ Transparent deals\n✅ Title clearance guaranteed\n✅ Legal support throughout\n\nWe've been serving with trust for 10+ years!",
      ur: "🔑 ایچ این ضمانت:\n• 100% تصدیق شدہ پراپرٹیز\n• کوئی چھپا ہوا خرچہ نہیں\n• شفاف سودے\n• ٹائٹل کلیئرنس",
    },
  },
  {
    patterns: ["how to contact", "contact karna", "contact karo", "nun batao", "how to reach", "how to connect", "phone number kya hai", "email kya hai", "email address", "phone number", "mobile", "033", "contact us karein"],
    response: {
      en: "📞 +92 333 4818866 💬\n📧 elitehorizonnexus@gmail.com\n📍 DHA Phase 5, Lahore, Pakistan\n\n🌐 Website: elitehorizonnexus.com\n\nOr use the chat below! 🙂",
      ur: "📞 +92 333 4818866 💬\n📧 elitehorizonnexus@gmail.com\n📍 DHA فیز 5، لاہور",
    },
  },
  {
    patterns: ["price per marla", "rate per marla", "marla ka price", "marla rate", "marla rate kya hai", "marla price list", "cost per marla", "marla per dollar", "marla ka kharcha", "per marla cost", "price by marla size", "marla wise price", "5 marla ka price", "10 marla ka price", "1 kanal ka price"],
    response: {
      en: "💰 Prices vary by location & type:\n\n• DHA Phase 10 5 Marla — Investor rates available\n• DHA Phase 10 10 Marla — Premium pricing\n• DHA Phase 6 10 Marla — Competitive rates\n• Commercial 4 Marla — DHA Phase 10\n• Commercial 8 Marla — DHA Phase 10\n\nContact +92 333 4818866 for specific pricing!",
      ur: "💰 قیمتیں مقام اور قسم کے مطابق مختلف ہیں:\n• DHA فیز 10 — 5 مارلا، 10 مارلا\n• تجارتی — 4 مارلا، 8 مارلا\nWhatsApp: +92 333 4818866",
    },
  },
  {
    patterns: ["plot price", "plot rate", "plot kharidna", "plot list", "plot market", "plot ka price", "plot rate DHA", "plot rate Bahria", "plot rate Johar", "plot rate Wapda", "plot price list", "plot rate list", "list of plots"],
    response: {
      en: "📋 Plot Prices vary by area:\n\n• DHA plots — premium pricing\n• Bahria Town plots — competitive rates\n• Johar Town plots — affordable\n• Wapda Town plots — budget-friendly\n\nFor current plot rates by area, WhatsApp +92 333 4818866!",
      ur: "📋 پلاٹس کی قیمتیں علاقے کے مطابق مختلف ہیں",
    },
  },
  {
    patterns: ["book appointment", "appointment booking", "appointment karna", "how to book", "meeting karna", "consultation", "meet the team", "team se milna", "office visit", "visit office", "office mein aana", "site visit", "property visit", "property dekhen"],
    response: {
      en: "📅 Book Your Free Appointment Today!\n\n👉 Online: Visit our website booking section\n👉 WhatsApp: +92 333 4818866\n👉 In-person: DHA Phase 5, Lahore\n\nWe offer:\n• Property site visits\n• Investment consultations\n• Legal document reviews\n\nLet's schedule a time that works for you!",
      ur: "📅 آپ کی مفت اپوائنٹمنٹ بک کریں!\nWhatsApp: +92 333 4818866",
    },
  },
  {
    patterns: ["write a review", "review dena", "submit review", "riwayat", "riwayat karna", "feedback dena", "testimonial karna", "review submit karna", "customer review", "write review", "review page", "review our service"],
    response: {
      en: "⭐ We'd love to hear your experience!\n\nHow to write a review:\n1. Visit our homepage\n2. Click 'Write a Review'\n3. Fill in your name, rating & feedback\n4. Submit — your review will appear after admin approval\n\nYour feedback helps us improve and helps others make informed decisions! 🙏",
      ur: "⭐ ہمیں آپ کا تجربہ سنتے ہیں!\n• ہوم پیج پر 'ریویو لکھیں' پر کلک کریں\n• آپ کا نام، ریٹنگ اور رائے درج کریں\n• جمع کریں",
    },
  },
  {
    patterns: ["property search", "search property", "property find", "find property", "kahan milay", "kahan mil sakti", "talaash", "property talaash", "property dhundna", "dhundna", "kahan milega", "property page", "browse properties", "our properties", "listings", "all properties", "property listings"],
    response: {
      en: "🔍 Browse All Properties:\n\nVisit our Properties page to see all verified listings!\n\n🔑 Filters available:\n• Search by city/area\n• Filter by price range\n• Filter by size (3, 5, 7, 10 Marla, 1/2 Kanal)\n• Featured properties only\n\n📱 Or WhatsApp us +92 333 4818866 for personalized recommendations!",
      ur: "🔍 تمام پراپرٹیز دیکھیں:\nپراپرٹیز صفحے پر جائیں\nفلاترز: شہر، قیمت، سائز",
    },
  },
  {
    patterns: ["dha files page", "dha files link", "dha files website", "dha files kam", "dha files kaunsa page", "dha files kahan hai", "where to see dha files", "dha files section", "dha files page kahan hai"],
    response: {
      en: "📁 Visit our DHA Files page for complete details!\n\nIt has:\n• All available DHA files\n• Residential and Commercial categories\n• Investor rates\n• Area details for each file\n\n🔗 Go to: elithorizonexus.com/dha-files\n\nOr visit: elithorizonexus.com/properties",
      ur: "📁 ہمارا DHA فائلز صفحہ دیکھیں!\nResidential، Commercial، سرمایہ کاری کی قیمتیں",
    },
  },
  {
    patterns: ["dha files page", "dha files link", "dha files website", "dha files kaunsa page", "dha files kahan hai", "where to see dha files", "dha files section", "dha files page kahan hai"],
    response: {
      en: "📁 Visit our DHA Files page for complete details!\n\nIt has:\n• All available DHA files\n• Residential and Commercial categories\n• Investor rates\n• Area details for each file\n\n📱 WhatsApp +92 333 4818866 for current rates!",
      ur: "📁 ہمارا DHA فائلز صفحہ دیکھیں!\n📱 WhatsApp +92 333 4818866",
    },
  },
  {
    patterns: ["dha phase 10 file investor rate", "dha phase 10 investor rate", "dha 10 investor", "investor rate dha phase 10", "dha 10 investor rate", "dha phase 10 rate", "dha 10 rate", "dha phase 10 5 marla rate", "dha phase 10 10 marla rate"],
    response: {
      en: "📊 DHA Phase 10 Investor Rates:\n\n• 5 Marla Residential file\n• 10 Marla Residential file\n\nBoth available at competitive investor rates. For current pricing details, contact:\n📱 +92 333 4818866\n📧 elitehorizonnexus@gmail.com",
      ur: "📊 DHA فیز 10 سرمایہ کاری کی قیمتیں:\n• 5 مارلا رہائشی\n• 10 مارلا رہائشی\nWhatsApp: +92 333 4818866",
    },
  },
  {
    patterns: ["dha phase 10 commercial file", "dha 10 4 marla", "dha 10 8 marla", "commercial 4 marla dha", "commercial 8 marla dha", "commercial file dha phase 10", "dha 10 commercial", "dha 10 commercial rate", "dha 4 marla", "dha 8 marla", "dha 10 4 marla commercial", "dha 10 8 marla commercial"],
    response: {
      en: "🏢 DHA Phase 10 Commercial Files:\n\n• 4 Marla Commercial — Investor rate\n• 8 Marla Commercial — Investor rate\n\nExcellent for business investment. Contact +92 333 4818866 for full details!",
      ur: "🏢 DHA فیز 10 تجارتی فائلز:\n• 4 مارلا تجارتی — سرمایہ کاری ریٹ\n• 8 مارلا تجارتی — سرمایہ کاری ریٹ\nWhatsApp: +92 333 4818866",
    },
  },
  {
    patterns: ["dha phase 10 residential file", "dha 10 residential", "residential file dha phase 10", "dha 10 residential file", "dha phase 10 5 marla residential", "dha phase 10 10 marla residential", "5 marla dha 10 residential", "10 marla dha 10 residential", "dha 10 5", "dha 10 10", "dha phase 10 marla residential file"],
    response: {
      en: "🏠 DHA Phase 10 Residential Files:\n\n• 5 Marla — Residential file\n• 10 Marla — Residential file\n\nFully verified with complete documentation. WhatsApp +92 333 4818866 for pricing!",
      ur: "🏠 DHA فیز 10 رہائشی فائلز:\n• 5 مارلا رہائشی\n• 10 مارلا رہائشی\nWhatsApp: +92 333 4818866",
    },
  },
  {
    patterns: ["dha phase 6 10 marla", "dha phase 6 10 marla price", "dha 6 10 marla", "dha 6 10 marla rate", "dha phase 6 10 marla rate", "dha 6 10 residential", "dha phase 6 residential", "dha 6 residential", "dha phase 6 10 marla files", "dha 6 10", "dha phase 6 10 marla investor rate"],
    response: {
      en: "🏡 DHA Phase 6 — 10 Marla Residential:\n\nPremium location with strong appreciation potential. Fully documented property ready for transfer. Contact +92 333 4818866 for current pricing!",
      ur: "🏡 DHA فیز 6 — 10 مارلا رہائشی",
    },
  },
  {
    patterns: ["dha phase 8", "dha phase 9", "dha phase 9 files", "dha phase 8 files", "dha 8 price", "dha 9 price", "dha phase 8 rate", "dha phase 9 rate", "dha phase 8 price", "dha phase 9 rate", "dha 8 rate", "dha 9 rate", "dha phase 8 residential", "dha phase 9 residential"],
    response: {
      en: "📊 DHA Phase 8 & Phase 9:\n\nDHA Phase 8 is well-established; Phase 9 shows strong growth potential. Both phases have available files. Contact +92 333 4818866 for current rates!",
      ur: "📊 DHA فیز 8 اور فیز 9:\nفیز 8 قائم؛ فیز 9 میں زرائع کی اضافہ\nWhatsApp: +92 333 4818866",
    },
  },
  {
    patterns: ["dha files page link", "dha files page website", "dha files page URL", "dha files page URL kya hai", "dha files page link kya hai", "dha files page URL link"],
    response: {
      en: "📁 DHA Files page link:\n\nVisit DHA Phase 5, Lahore or\nWhatsApp +92 333 4818866\n\nFor DHA files details, visit our DHA Files page or contact us directly!",
      ur: "📁 DHA فائلز صفحہ:\nDHA فیز 5، لاہور\nWhatsApp +92 333 4818866",
    },
  },
  {
    patterns: ["how many properties", "kitni properties hain", "how many listings", "property count", "kitni پراپرٹیز", "current listings count"],
    response: {
      en: "📋 We have a growing portfolio of verified properties across 11+ premium areas in Lahore including DHA, Bahria Town, Lake City, Johar Town, Valencia Town, Wapda Town, Tariq Garden, NFC, UET, Audit & Accounts, Muhafiz Town, Nasheman Iqbal, and Engineer Town.\n\n📱 Contact +92 333 4818866 for the latest property count!",
      ur: "📋 لاہور کے 11+ پریمیم علاقوں میں پراپرٹیز کا ایک بڑا پورٹفولیو\nWhatsApp: +92 333 4818866",
    },
  },
  {
    patterns: ["about this company", "who runs EHN", "EHN क्या है", "what is EHN", "what is Elite Horizon Nexus", "EHN full form", "EHN kya hai", "EHN kis ne bani", "EHN ki kahani", "EHN kaise banai"],
    response: {
      en: "🏢 Elite Horizon Nexus (EHN) is a premier real estate company in Lahore, Pakistan.\n\n• Founded by Haseeb Yawar Jutt\n• 10+ years of experience\n• Specializing in Buy, Sell, Rent, Construction & Legal\n• 250+ properties sold\n• 500+ happy clients\n\nWe're committed to transparency and excellence!",
      ur: "🏢 ایلیٹ ہورائزن نیکسس (EHN) لاہور کی ایک پریمیم رئیل اسٹیٹ کمپنی ہے\n• ہاشم یور جنگ کی بنیاد\n• 10+ سال تجربہ\n• 250+ پراپرٹیز فروخت",
    },
  },
  {
    patterns: ["construction company", "tamuraat company", "construction karna", "griha banana", "griha ka kharida", "builder", "builder kharidna", "builder karna", "contractor", "naqal ka kaam", "construction kahan se"],
    response: {
      en: "🏗️ EHN provides construction services:\n\n✅ Grey structure to turnkey\n✅ Interior & exterior finishing\n✅ Kitchen & bathroom fit-out\n✅ Quality materials & skilled labor\n✅ Project management & supervision\n\nGet a free construction quote today! 📱 +92 333 4818866",
      ur: "🏗️ ایچ این تعمیراتی خدمات دیتے ہیں\nگرے سٹرکچر سے ٹرن کی تک",
    },
  },
  {
    patterns: ["legal services", "advokat", "lawyer", "legal advice", "lawyer karna", "legal services karna", "kis advokat ko", "court case"],
    response: {
      en: "⚖️ EHN Legal Advisory Services:\n\n• Property title verification\n• Documentation assistance\n• FBR/Mutation handling\n• Contract drafting & review\n• Dispute resolution support\n• Court-related property matters\n\nAll transactions are 100% legal and transparent!",
      ur: "⚖️ ایچ این قانونی خدمات\n• ٹائٹل تصدیق\n• دستاویزات",
    },
  },
  {
    patterns: ["property inspection", "property check", "property survey", "property inspect", "kiya check karni chahiye", "property verify karna", "dekhwana", "ziyarat karna", "site visit karna", "property inspect karna", "kiya dekhna hai"],
    response: {
      en: "🔍 Property Inspection Services Available!\n\nWe offer:\n• On-site property visits\n• Property condition reports\n• Title & documentation verification\n• Market value assessment\n\n📱 Schedule a property inspection: +92 333 4818866",
      ur: "🔑 پراپرٹی کی نگرانی کے خدمات\n• فیلڈ وسٹ\n• حیثیت کی رپورٹ\n• دستاویزات کی تصدیق",
    },
  },
  {
    patterns: ["referral", "refer a friend", "refer karna", "friend ko refer", "refer karo", "refer bonus", "referral program", "referral karna", "kis ko refer karein", "refer program"],
    response: {
      en: "👥 Referral Program Coming Soon!\n\nWe're planning a referral bonus program for clients who refer new buyers or sellers. Stay tuned — and in the meantime, share our WhatsApp: +92 333 4818866 with friends who need property services!",
      ur: "👥 ریفرل کا پروگرام قریب آ رہا ہے\nابھی WhatsApp شیئر کریں: +92 333 4818866",
    },
  },
  {
    patterns: ["property insurance", "insurance", "insurance for property", "property insurance karna", "zariyat ka insurance", "insurance claim", "property insurance karna"],
    response: {
      en: "🛡️ We can guide you on property insurance options!\n\nWhile we don't directly sell insurance, our team can:\n• Recommend trusted insurance providers\n• Explain coverage options for your property\n• Help with insurance documentation\n\n📱 Ask us today: +92 333 4818866",
      ur: "🛡️ پراپرٹی انشورنسس کے بارے میں ہماری رہنمائی\nWhatsApp: +92 333 4818866",
    },
  },
  {
    patterns: ["mortgage", "home loan assistance", "property mortgage", "bank loan for property", "loan for buying property", "property loan", "mortgage assistance", "bank financing", "bankein"],
    response: {
      en: "🏦 Mortgage & Loan Assistance:\n\nWe help connect you with:\n• Bank mortgage options\n• Home loan providers\n• Owner financing deals\n• Flexible installment plans\n\n📱 Chat now: +92 333 4818866",
      ur: "🏦 بینک مورٹگیج اور لاون فراہمی\nWhatsApp: +92 333 4818866",
    },
  },
  {
    patterns: ["property for sale", "property for rent", "property for purchase", "property available", "property to buy", "property listing", "listings available", "properties for sale", "for sale", "properties for rent", "for rent", "for purchase", "kharidne ke liye", "bechni hai", "karna hai", "let go", "available now"],
    response: {
      en: "📋 Current Properties Available:\n\nBrowse our full listings at:\n• /properties for all available properties\n• /dha-files for DHA file investments\n• WhatsApp +92 333 4818866 for personalized recommendations!\n\nWe have residential, commercial, and investment properties ready for you!",
      ur: "📋 موجودہ پراپرٹیز:\n• /properties تمام پراپرٹیز کے لیے\n• /dha-files DHA فائلز\n• WhatsApp: +92 333 4818866",
    },
  },
  {
    patterns: ["property transfer", "property change of name", "property mutation", "property name change", "echi process", "mutation process", "property ka naam change karna", "name change karna", "property ka naam kya karna hai", "property ka echi kaise karna"],
    response: {
      en: "🔄 Property Transfer Services:\n\nOur legal team handles:\n• Complete echi/mutation process\n• Title transfer to new owner's name\n• FBR registration update\n• Land registry submission\n\n📱 +92 333 4818866 — Let us handle the paperwork!",
      ur: "🔑 پراپرٹی ٹرانسفر سروسز\nمکمل ایچی/میوٹیشن عمل\nWhatsApp +92 333 4818866",
    },
  },
  {
    patterns: ["new project", "upcoming project", "new launch", "new project kya hai", "kia naya project hai", "new launch kya hai", "upcoming kya hai", "new project launch", "naya project", "naya launch", "new project kahan hai", "upcoming launch"],
    response: {
      en: "🚀 New Projects Updates:\n\nStay tuned for upcoming real estate launches across DHA, Bahria Town, and prime Lahore locations!\n\n📱 Follow us on Facebook for the latest updates: https://www.facebook.com/profile.php?id=61591953155721\n\nOr WhatsApp +92 333 4818866 for launch alerts!",
      ur: "🚨 نئے منصوبوں کی وضاحت\nFacebook فالو کریں: EHN Property Solutions\nWhatsApp +92 333 4818866",
    },
  },
  {
    patterns: ["dha location", "dha address", "dha where", "dha address kahan hai", "dha jahan hai", "dha phase kahan hai", "DHA Lahore", "DHA location Lahore"],
    response: {
      en: "📍 DHA (Defence Housing Authority) is located in Lahore, Pakistan. EHN headquarters is at DHA Phase 5, Lahore. DHA spans multiple phases (1-10) across the city, each offering premium residential and commercial properties.\n\nWhatsApp +92 333 4818866 for location-specific guidance!",
      ur: "📍 DHA لاہور میں واقع ہے\nایچ این دفتر: DHA فیز 5\nWhatsApp +92 333 4818866",
    },
  },
  {
    patterns: ["company address", "office address", "where is your office", "dha phase 5 address", "head office address", "office kahan hai exact", "location exact", "address kya hai", "complete address", "EHN address", "EHN office"],
    response: {
      en: "🏢 EHN Property Solutions Office:\n📍 DHA Phase 5, Lahore, Pakistan\n\n📞 +92 333 4818866\n📧 elitehorizonnexus@gmail.com\n\nVisit us at DHA Phase 5 for a free consultation!",
      ur: "🏢 ایچ این دفتر: DHA فیز 5، لاہور",
    },
  },
  {
    patterns: ["facebook", "follow us", "Facebook like", "facebook page", "facebook link", "Facebook page kya hai", "Facebook follow", "facebook kahan hai", "facebook kya hai", "social media"],
    response: {
      en: "📱 Follow Us on Facebook:\nhttps://www.facebook.com/profile.php?id=61591953155721\n\nLike our page for the latest property listings, project updates, and special offers!",
      ur: "📱 Facebook پیج فالو کریں",
    },
  },
  {
    patterns: ["how to find", "how to choose", "how to decide", "kya kharidna chahiye", "kis property ko kharidun", "best property", "which property", "property recommend", "kaunsi property", "best property kya hai", "best property kaunsi", "property kaise chune", "property select karein"],
    response: {
      en: "💡 Tips to Choose the Right Property:\n\n1️⃣ Define your budget & needs\n2️⃣ Choose the right location\n3️⃣ Check documentation & title\n4️⃣ Verify property ownership\n5️⃣ Compare prices in the area\n6️⃣ Consider future development potential\n\n📱 Get personalized recommendations: WhatsApp +92 333 4818866",
      ur: "💡 سہی پراپرٹی کیسے چنیں:\n1️⃣ بجٹ طے کریں\n2️⃣ مقام منتخب کریں\n3️⃣ دستاویزات چیک کریں\n4️⃣ ٹائٹل تصدیق کریں\n5️⃣ قیمتیں موازنہ کریں\nWhatsApp: +92 333 4818866",
    },
  },
  {
    patterns: ["dha files page description", "what is dha page", "dha files page kya hai", "dha files page mein kya milayega", "dha files page contents", "dha files page mein kya kya hain", "dha files about"],
    response: {
      en: "📁 Our DHA Files page has:\n💠 All DHA file types available\n💠 Residential (5 Marla, 10 Marla, 1 Kanal, 2 Kanal)\n💠 Commercial (4 Marla, 8 Marla)\n💠 Investor rates for each file\n💠 Area details & directions\n💠 Contact for current prices\n\nVisit our DHA Files page now!",
      ur: "📁 DHA فائلز صفحے میں:\n🏠 رہائشی — 5 مارلا، 10 مارلا\n🏢 تجارتی — 4 مارلا، 8 مارلا\n💠 سرمایہ کاری کی قیمتیں",
    },
  },
  {
    patterns: ["how much", "price range", "property cost", "how much does it cost", "price kya hai", "kitne ka hai", "kitni tikhi hai", "property ka kharcha", "kitne me milti hai", "property ka kharcha kitna hai"],
    response: {
      en: "💰 Property prices vary based on location, size, and type. We don't list fixed prices because market rates change daily.\n\n📱 WhatsApp +92 333 4818866 for the latest prices on your preferred property!",
      ur: "💰 پراپرٹی کی قیمتیں مختلف ہیں\nWhatsApp +92 333 4818866",
    },
  },
  {
    patterns: ["how to invest", "how to start investing", "investment karein", "investment kahan se shuru karein", "invest in real estate", "invest in property", "real estate invest", "how to buy investment property", "investment kaise shuru karein", "investment kaise karein"],
    response: {
      en: "📈 How to Start Investing in Real Estate:\n\n1️⃣ Set your budget\n2️⃣ Research the location\n3️⃣ Contact EHN for market insights\n4️⃣ Choose verified properties\n5️⃣ Complete documentation\n6️⃣ Start earning returns!\n\n📱 Get free investment guidance: +92 333 4818866",
      ur: "📈 سرمایہ کاری کیسے شروع کریں\n1️⃣ بجٹ طے کریں\n2️⃣ مقام کا تحقیق\n3️⃣ ایچ این سے رابطہ\nWhatsApp: +92 333 4818866",
    },
  },
  {
    patterns: ["construction cost per marla", "construction ka kharcha", "construction per square feet", "construction rate Lahore", "construction cost estimate", "griha banane ka kharcha", "griha ka kharcha", "construction cost per marla kya hai", "construction rate per marla"],
    response: {
      en: "🏗️ Construction Cost Estimates:\n\n• Grey Structure: PKR 3.5-5 Marla per sq ft\n• Full Construction (Turnkey): PKR 5-8 Marla per sq ft\n• Interior Finishing: PKR 800-1500 per sq ft\n\nGet a FREE customized estimate today! 📱 +92 333 4818866",
      ur: "🏗️ تعمیرات کا تخمینہ\n• گرے سٹرکچر: پر مربع فٹ 3.5-5 مارلا\n• مکمل تعمیرات: پر مربع فٹ 5-8 مارلا\n• انٹیریر: پر مربع فٹ 800-1500",
    },
  },
  {
    patterns: ["service charges", "EHN charges", "EHN fee", "EHN commission", "service fee", "commission kya hota hai", "EHN ka charge", "EHN fee kya hai", "EHN ki fee", "fee kya hai", "rate kya hai", "how much EHN charges", "EHN services charges", "kya charge karti hai"],
    response: {
      en: "💸 EHN Service Charges:\n\n• No hidden fees — transparent pricing\n• Commission-based on property value\n• Free market valuation\n• Free consultation\n\nWe believe in honest, transparent business practices! 📱 +92 333 4818866",
      ur: "💸 ایچ این کی فیس\nشفاف ماحول میں کوئی چھپا ہوا چارج نہیں",
    },
  },
  {
    patterns: ["payment plan", "installment plan", "installment karna", "installment se kharidna", "how to pay installment", "property installment", "property payment plan", "payment by installment", "kis tarah se rakh sakte ho", "kis plan se kharid sakte ho", "custom payment plan"],
    response: {
      en: "💰 Flexible Payment Plans Available!\n\n• 6-month installment plans\n• 12-month installment plans\n• 24-month installment plans\n• 36-month installment plans\n• Bank financing facilitation\n\n📱 Contact us for a custom payment plan: +92 333 4818866",
      ur: "💰 لچک دار اقساطی منصوبے\nWhatsApp +92 333 4818866",
    },
  },
  {
    patterns: ["dha phase 10 5 marla files investor", "dha phase 10 10 marla files investor", "5 marla investor rate", "10 marla investor rate", "dha 10 investor 5 marla", "dha 10 investor 10 marla", "dha 10 5 marla investor rate", "dha 10 10 marla investor rate", "dha phase 10 5 marla investor", "dha phase 10 10 marla investor", "dha phase 10 investor files", "dha phase 10 investor rate 5", "dha phase 10 investor rate 10"],
    response: {
      en: "📊 DHA Phase 10 Investor Files:\n\n🏠 Residential: 5 Marla & 10 Marla — Investor rates available\n🏢 Commercial: 4 Marla & 8 Marla — Investor rates available\n\nAll files are fully verified & documented.\n📱 WhatsApp +92 333 4818866 for details!",
      ur: "📊 DHA فیز 10 سرمایہ کاری فائلز\nWhatsApp +92 333 4818866",
    },
  },
  {
    patterns: ["dha phase 10 1 kanal file", "dha 1 kanal file", "1 kanal file DHA", "1 Kanal price DHA", "1 Kanal DHA phase 10", "1 Kanal DHA rate", "one Kanal DHA price", "1 Kanal price DHA phase 10", "one Kanal file DHA rate", "dha 1 kanal investor rate", "1 Kanal investor DHA"],
    response: {
      en: "🏠 DHA 1 Kanal File:\n\nPremium exclusive property with top appreciation potential. Fully documented and verified.\n\n📱 WhatsApp +92 333 4818866 for 1 Kanal file rate and investor details!",
      ur: "🏠 DHA 1 کینال فائل\nپریمیم خاص پراپرٹی",
    },
  },
  {
    patterns: ["EHN trust", "EHN reliable", "EHN trustworthy", "EHN verified", "EHN reputation", "EHN reviews", "EHN feedback", "EHN client", "EHN experience", "EHN professional", "EHN best", "EHN company", "why choose EHN", "EHN good", "EHN real", "EHN legit", "EHN genuine", "EHN original", "EHN services review", "EHN rating", "EHN quality", "EHN best company", "EHN best real estate", "EHN Lahore"],
    response: {
      en: "🌟 Why Choose EHN?\n\n✅ 10+ years trusted experience\n✅ 250+ properties sold\n✅ 500+ happy clients\n✅ 100% verified & documented properties\n✅ Zero hidden charges\n✅ Transparent deals\n✅ Professional legal support\n✅ Free market valuation\n✅ Expert construction services\n✅ Best investment guidance\n\n📱 WhatsApp +92 333 4818866 — Experience the EHN difference today!",
      ur: "🌟 ایچ این کیون چنیں\n✅ 10+ سال تجربہ\n✅ 250+ پراپرٹیز فروخت\n✅ 500+ خوش کلائنٹس\n✅ 100% تصدیق شدہ",
    },
  },
  {
    patterns: ["whatsapp direct", "whatsapp us", "whatsapp contact", "send message on whatsapp", "whatsapp link", "whatsapp chat", "whatsapp connect", "whatsapp now", "contact on whatsapp", "connect whatsapp", "direct whatsapp", "whatsapp number direct", "whatsapp direct number", "just whatsapp me", "whatsapp me", "whatsapp karein"],
    response: {
      en: "📱 WhatsApp Direct:\n\n💬 Click here to chat: https://wa.me/+923334818866\n\nOr save our number: +92 333 4818866\n\nWe're ready to help with property inquiries, appointments, and consultations! 😊",
      ur: "📱 واٹس ایپ کنیکٹ\nWhatsApp: +92 333 4818866\n😊",
    },
  },
  {
    patterns: ["how to contact EHN", "connect EHN", "talk to EHN", "EHN representative", "talk to team", "talk to us", "EHN helpline", "EHN phone", "EHN phone number", "talk to support", "support EHN", "support chat", "chat with EHN", "talk now", "connect now", "talk to an agent"],
    response: {
      en: "💬 Talk to EHN Today!\n\nWhatsApp: +92 333 4818866\n📧 elitehorizonnexus@gmail.com\n📍 DHA Phase 5, Lahore\n\nOr use this chat — we're online and ready to help! 😊",
      ur: "💬 ایچ این سے بات چیت",
    },
  },
  {
    patterns: ["EHN WhatsApp", "ehn whatsapp", "EHN whatsapp direct", "whatsapp EHN direct", "whatsapp EHN number"],
    response: {
      en: "📱 EHN WhatsApp: +92 333 4818866 💬\n\nSend us a message for instant property consultation!",
      ur: "📱 EHN WhatsApp: +92 333 4818866",
    },
  },
];

const quickReplies = [
  { en: "I want to buy a property", ur: "میں پراپرٹی خریدنا چاہتا/چاہتی ہوں" },
  { en: "I want to sell my property", ur: "میں اپنی پراپرٹی بیچنا چاہتا/چاہتی ہوں" },
  { en: "DHA Files info", ur: "DHA فائلز کی معلومات" },
  { en: "Book an appointment", ur: "اپوائنٹمنٹ بک کریں" },
  { en: "Construction services", ur: "تعمیراتی خدمات" },
  { en: "Whatsapp us", ur: "واٹس ایپ پر رابطہ" },
  { en: "Property prices", ur: "پراپرٹی کی قیمتیں" },
  { en: "About EHN", ur: "ایچ این کے بارے میں" },
];

const botResponses = {
  default: {
    en: "Thank you for your message! Our team will review it and get back to you shortly. For immediate assistance, please WhatsApp us:",
    ur: "آپ کے پیغام کا شکریہ! ہماری ٹیم جلد آپ سے رابطہ کرے گی۔ فوری مدد کیلئے:",
  },
  fallback: {
    en: "I'm not sure I understand. Could you rephrase? Or you can use one of these quick options:",
    ur: "میں سمجھ نہیں سکا۔ براہ کرم دوبارہ بتائیں۔ یا یہ تیز اختیارات استعمال کریں:",
  },
};

function normalizeText(text: string): string {
  return text.toLowerCase().trim();
}

function normalizeUrdu(text: string): string {
  return text.toLowerCase().replace(/[\u064B-\u0652]/g, "").trim();
}

function findBestMatch(userMsg: string, lang: string): string | null {
  const msgEn = normalizeText(userMsg);
  const msgUr = normalizeUrdu(userMsg);

  for (const faq of faqs) {
    for (const pattern of faq.patterns) {
      const pEn = normalizeText(pattern);
      const pUr = normalizeUrdu(pattern);

      if (msgEn.includes(pEn) || msgUr.includes(pUr)) {
        return faq.response[lang as keyof { en: string; ur: string }] || faq.response.en;
      }
    }
  }

  return null;
}

let currentLanguage = "en";

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { language: ctxLanguage } = useLanguage();

  currentLanguage = ctxLanguage;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleOpen = () => {
    setIsOpen(true);
    if (messages.length === 0) {
        const welcomeMsg: Message = {
          id: 1,
          text:
            currentLanguage === "ur"
              ? "السلام علیکم! ایچ این میں خوش آمدید۔ میں آپ کی کیسے مدد کر سکتا ہوں؟"
              : "Welcome to EHN! 👋 How can I help you today?",
          sender: "bot",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages([welcomeMsg]);
    }
  };

  const getBotResponse = useCallback(
    (userMsg: string): string => {
      const match = findBestMatch(userMsg, currentLanguage);
      if (match) return match;

      const hasUrdu = /[\u0600-\u06FF]/.test(userMsg);
      return hasUrdu
        ? botResponses.fallback.ur
        : botResponses.default.en + " WhatsApp: +92 333 4818866";
    },
    []
  );

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: messages.length + 1,
      text: text.trim(),
      sender: "user",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botMsg: Message = {
        id: messages.length + 2,
        text: getBotResponse(text),
        sender: "bot",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 300);
  };

  return (
    <>
      <button
        onClick={() => (isOpen ? setIsOpen(false) : handleOpen())}
        className={`fixed bottom-6 right-4 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110 ${
          isOpen ? "bg-red-500 hover:bg-red-600" : "bg-brand-green hover:bg-brand-green-dark"
        }`}
        aria-label="Live Chat"
      >
        {isOpen ? (
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </button>

      {isOpen && (
        <div className="fixed bottom-20 right-4 z-50 w-80 sm:w-96 h-[480px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in border border-gray-200">
          <div className="bg-gradient-to-r from-brand-green to-brand-green-dark p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-gold rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">EHN</span>
            </div>
            <div className="flex-1">
              <div className="text-white font-semibold text-sm">EHN Support</div>
              <div className="flex items-center gap-1 text-green-300 text-xs">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                Online
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm whitespace-pre-wrap ${
                  msg.sender === "user"
                    ? "bg-brand-green text-white rounded-br-md"
                    : "bg-white text-gray-800 shadow-sm rounded-bl-md"
                }`}>
                  <p>{msg.text}</p>
                  <p className={`text-[10px] mt-1 ${msg.sender === "user" ? "text-white/70" : "text-gray-400"}`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white px-4 py-3 rounded-2xl shadow-sm">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length <= 2 && (
            <div className="p-3 bg-gray-50 border-t border-gray-100">
              <div className="flex flex-wrap gap-2">
                {quickReplies.map((reply, i) => (
                  <button
                    key={i}
                    onClick={() => sendMessage(currentLanguage === "ur" ? reply.ur : reply.en)}
                    className="text-xs bg-white border border-brand-green/30 text-brand-green px-3 py-1.5 rounded-full hover:bg-brand-green hover:text-white transition-all"
                  >
                    {currentLanguage === "ur" ? reply.ur : reply.en}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="p-3 bg-white border-t border-gray-100">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={currentLanguage === "ur" ? "پیغام لکھیں..." : "Type a message..."}
                className="flex-1 px-4 py-2.5 rounded-full border border-gray-200 focus:border-brand-green outline-none text-sm"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="bg-brand-green hover:bg-brand-green-dark text-white w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-50"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}