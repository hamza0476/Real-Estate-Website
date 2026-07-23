"use client";

import { useLanguage } from "@/contexts/LanguageContext";

type Filters = {
  city: string;
  area: string;
  priceRange: string;
  size: string;
};

type PropertySearchProps = {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
};

const cities = [
  { value: "", en: "All Cities", ur: "تمام شہر" },
  { value: "lahore", en: "Lahore", ur: "لاہور" },
  { value: "islamabad", en: "Islamabad", ur: "اسلام آباد" },
  { value: "karachi", en: "Karachi", ur: "کراچی" },
];

const areas = [
  { value: "", en: "All Areas", ur: "تمام علاقے" },
  { value: "dha", en: "DHA", ur: "DHA" },
  { value: "bahria", en: "Bahria Town", ur: "بحریہ ٹاؤن" },
  { value: "lakecity", en: "Lake City", ur: "لیک سٹی" },
  { value: "johar", en: "Johar Town", ur: "جوہر ٹاؤن" },
  { value: "model", en: "Model Town", ur: "ماڈل ٹاؤن" },
];

const priceRanges = [
  { value: "", en: "All Prices", ur: "تمام قیمتیں" },
  { value: "0-50", en: "Under 50 Lac", ur: "50 لاکھ سے کم" },
  { value: "50-100", en: "50 Lac - 1 Crore", ur: "50 لاکھ - 1 کروڑ" },
  { value: "100-250", en: "1 - 2.5 Crore", ur: "1 - 2.5 کروڑ" },
  { value: "250-500", en: "2.5 - 5 Crore", ur: "2.5 - 5 کروڑ" },
  { value: "500+", en: "5+ Crore", ur: "5 کروڑ سے زیادہ" },
];

const sizes = [
  { value: "", en: "All Sizes", ur: "تمام سائز" },
  { value: "3marla", en: "3 Marla", ur: "3 مرلہ" },
  { value: "5marla", en: "5 Marla", ur: "5 مرلہ" },
  { value: "7marla", en: "7 Marla", ur: "7 مرلہ" },
  { value: "10marla", en: "10 Marla", ur: "10 مرلہ" },
  { value: "1kanal", en: "1 Kanal", ur: "1 کنال" },
  { value: "2kanal", en: "2 Kanal", ur: "2 کنال" },
];

export default function PropertySearch({ filters, onFilterChange }: PropertySearchProps) {
  const { t, language } = useLanguage();

  const handleChange = (key: keyof Filters, value: string) => {
    onFilterChange({ ...filters, [key]: value });
  };

  return (
    <div className="card-3d rounded-2xl p-6 mb-10">
      <h2 className="text-xl font-bold text-brand-green mb-4 flex items-center gap-2">
        🔍 {t("searchProperties")}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* City */}
        <div>
          <label className="block text-sm font-semibold text-brand-green mb-1.5">{t("city")}</label>
          <select
            value={filters.city}
            onChange={(e) => handleChange("city", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-fast text-sm bg-white"
          >
            {cities.map((c) => (
              <option key={c.value} value={c.value}>
                {language === "ur" ? c.ur : c.en}
              </option>
            ))}
          </select>
        </div>

        {/* Area */}
        <div>
          <label className="block text-sm font-semibold text-brand-green mb-1.5">{t("area")}</label>
          <select
            value={filters.area}
            onChange={(e) => handleChange("area", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-fast text-sm bg-white"
          >
            {areas.map((a) => (
              <option key={a.value} value={a.value}>
                {language === "ur" ? a.ur : a.en}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-semibold text-brand-green mb-1.5">{t("priceRange")}</label>
          <select
            value={filters.priceRange}
            onChange={(e) => handleChange("priceRange", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-fast text-sm bg-white"
          >
            {priceRanges.map((p) => (
              <option key={p.value} value={p.value}>
                {language === "ur" ? p.ur : p.en}
              </option>
            ))}
          </select>
        </div>

        {/* Size */}
        <div>
          <label className="block text-sm font-semibold text-brand-green mb-1.5">{t("size")}</label>
          <select
            value={filters.size}
            onChange={(e) => handleChange("size", e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none transition-fast text-sm bg-white"
          >
            {sizes.map((s) => (
              <option key={s.value} value={s.value}>
                {language === "ur" ? s.ur : s.en}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Quick filter chips */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => onFilterChange({ city: "", area: "dha", priceRange: "", size: "" })}
          className="text-xs bg-brand-green/10 text-brand-green px-3 py-1.5 rounded-full hover:bg-brand-green hover:text-white transition-fast"
        >
          DHA Properties
        </button>
        <button
          onClick={() => onFilterChange({ city: "", area: "bahria", priceRange: "", size: "" })}
          className="text-xs bg-brand-green/10 text-brand-green px-3 py-1.5 rounded-full hover:bg-brand-green hover:text-white transition-fast"
        >
          Bahria Town
        </button>
        <button
          onClick={() => onFilterChange({ city: "", area: "", priceRange: "50-100", size: "" })}
          className="text-xs bg-brand-gold/20 text-brand-gold-dark px-3 py-1.5 rounded-full hover:bg-brand-gold hover:text-white transition-fast"
        >
          Under 1 Crore
        </button>
        <button
          onClick={() => onFilterChange({ city: "", area: "", priceRange: "", size: "5marla" })}
          className="text-xs bg-brand-green/10 text-brand-green px-3 py-1.5 rounded-full hover:bg-brand-green hover:text-white transition-fast"
        >
          5 Marla
        </button>
        <button
          onClick={() => onFilterChange({ city: "", area: "", priceRange: "", size: "1kanal" })}
          className="text-xs bg-brand-green/10 text-brand-green px-3 py-1.5 rounded-full hover:bg-brand-green hover:text-white transition-fast"
        >
          1 Kanal
        </button>
        {(filters.city || filters.area || filters.priceRange || filters.size) && (
          <button
            onClick={() => onFilterChange({ city: "", area: "", priceRange: "", size: "" })}
            className="text-xs bg-red-100 text-red-600 px-3 py-1.5 rounded-full hover:bg-red-500 hover:text-white transition-fast"
          >
            ✕ Clear All
          </button>
        )}
      </div>
    </div>
  );
}
