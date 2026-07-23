"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const serviceOptions = [
  { value: "buy", en: "Buy Property", ur: "پراپرٹی خریدیں" },
  { value: "sell", en: "Sell Property", ur: "پراپرٹی بیچیں" },
  { value: "rent", en: "Rent Property", ur: "کرایہ پر لیں" },
  { value: "dha", en: "DHA Files", ur: "DHA فائلز" },
  { value: "construction", en: "Construction", ur: "تعمیرات" },
  { value: "legal", en: "Legal Advisory", ur: "قانونی مشاورت" },
  { value: "investment", en: "Investment Consultancy", ur: "سرمایہ کاری مشاورت" },
];

const timeSlots = [
  "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"
];

export default function AppointmentForm() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", service: "", date: "", time: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split("T")[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-brand-green mb-1.5">{t("phone")} *</label>
          <input
            type="tel"
            id="phone"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-fast text-sm"
            placeholder="+92 3XX XXXXXXX"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-brand-green mb-1.5">{t("email")}</label>
        <input
          type="email"
          id="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-fast text-sm"
          placeholder="your@email.com"
        />
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-semibold text-brand-green mb-1.5">Service Required *</label>
        <select
          id="service"
          required
          value={formData.service}
          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-fast text-sm bg-white"
        >
          <option value="">{language === "ur" ? "خدمت منتخب کریں" : "Select a service"}</option>
          {serviceOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {language === "ur" ? opt.ur : opt.en}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="date" className="block text-sm font-semibold text-brand-green mb-1.5">{t("selectDate")} *</label>
          <input
            type="date"
            id="date"
            required
            min={today}
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-fast text-sm"
          />
        </div>
        <div>
          <label htmlFor="time" className="block text-sm font-semibold text-brand-green mb-1.5">{t("selectTime")} *</label>
          <select
            id="time"
            required
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-fast text-sm bg-white"
          >
            <option value="">{language === "ur" ? "وقت منتخب کریں" : "Select time"}</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>{slot}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-brand-green mb-1.5">{t("message")}</label>
        <textarea
          id="message"
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-fast text-sm resize-none"
          placeholder={language === "ur" ? "اضافی تفصیلات (اختیاری)" : "Additional details (optional)"}
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full glass-gold text-brand-green-dark py-3.5 rounded-xl font-bold text-lg transition-fast btn-3d shadow-3d disabled:opacity-50"
      >
        {status === "loading" ? "Booking..." : `📅 ${t("bookAppointment")}`}
      </button>

      {status === "success" && (
        <div className="bg-green-50 text-green-700 px-4 py-3 rounded-xl text-sm font-medium animate-fade-in">
          ✅ {language === "ur" ? "اپوائنٹمنٹ بک ہو گئی! ہم جلد آپ سے رابطہ کریں گے۔" : "Appointment booked successfully! We will contact you shortly."}
        </div>
      )}
      {status === "error" && (
        <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl text-sm font-medium animate-fade-in">
          ❌ {language === "ur" ? "کچھ غلط ہو گیا۔ براہ کرم واٹس ایپ پر رابطہ کریں۔" : "Something went wrong. Please try WhatsApp."}
        </div>
      )}
    </form>
  );
}
