"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ContactForm() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-brand-green mb-1.5">{t("fullName")} *</label>
        <input
          type="text"
          id="name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-fast text-sm"
          placeholder={language === "ur" ? "پورا نام درج کریں" : "Enter your full name"}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-brand-green mb-1.5">{t("email")} *</label>
          <input
            type="email"
            id="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-fast text-sm"
            placeholder="your@email.com"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-brand-green mb-1.5">{t("phone")}</label>
          <input
            type="tel"
            id="phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-fast text-sm"
            placeholder="+92 3XX XXXXXXX"
          />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-brand-green mb-1.5">{t("message")} *</label>
        <textarea
          id="message"
          required
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-fast text-sm resize-none"
          placeholder={language === "ur" ? "آپ ہماری کیسے مدد کر سکتے ہیں..." : "Tell us how we can help you..."}
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full glass-gold text-brand-green-dark py-3.5 rounded-xl font-bold text-lg transition-fast btn-3d shadow-3d disabled:opacity-50"
      >
        {status === "loading" ? (language === "ur" ? "بھیج رہا ہے..." : "Sending...") : t("sendMessage")}
      </button>
      {status === "success" && (
        <div className="bg-green-50 text-green-700 px-4 py-3 rounded-xl text-sm font-medium animate-fade-in">
          ✅ {language === "ur" ? "شکریہ! آپ کا پیغام موصول ہو گیا۔ ہم جلد آپ سے رابطہ کریں گے۔" : "Thank you! Your message has been sent successfully. We'll get back to you shortly."}
        </div>
      )}
      {status === "error" && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl text-sm font-medium animate-fade-in">
          ❌ {language === "ur" ? "کچھ غلط ہو گیا۔ براہ کرم واٹس ایپ پر رابطہ کریں۔" : "Something went wrong. Please try again or contact us via WhatsApp."}
        </div>
      )}
    </form>
  );
}
