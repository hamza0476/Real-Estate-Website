"use client";

export default function FounderPhoto() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 bg-gradient-to-br from-brand-green/20 to-brand-gold/20 rounded-3xl blur-xl" />
      <img
        src="/founder.jpeg"
        alt="Haseeb Yawar Jutt — Founder & CEO of EHN Property Solutions"
        className="relative rounded-2xl shadow-3d w-full object-cover aspect-[3/4]"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.style.display = "none";
          const fallback = target.nextElementSibling as HTMLElement;
          if (fallback) fallback.style.display = "flex";
        }}
      />
      <div className="relative rounded-2xl shadow-3d w-full aspect-[3/4] bg-gradient-to-br from-brand-green to-brand-green-dark flex flex-col items-center justify-center text-white" style={{ display: "none" }}>
        <div className="w-32 h-32 rounded-full bg-white/20 flex items-center justify-center mb-6">
          <svg className="w-20 h-20 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
          </svg>
        </div>
        <div className="text-2xl font-bold font-heading">Haseeb Yawar Jutt</div>
        <div className="text-white/70 text-sm mt-1">Founder & CEO</div>
      </div>
    </div>
  );
}
