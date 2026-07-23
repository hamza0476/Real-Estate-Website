"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function QRCodeWidget() {
  const [showQR, setShowQR] = useState(false);
  const { t } = useLanguage();

  // Generate QR code SVG for WhatsApp link
  const qrCodeSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="#1a5632">
      <rect width="100" height="100" fill="white"/>
      <g transform="scale(2.5)">
        <!-- QR Code pattern for wa.me/923334818866 -->
        <rect x="2" y="2" width="3" height="3"/>
        <rect x="5" y="2" width="1" height="1"/>
        <rect x="8" y="2" width="3" height="3"/>
        <rect x="2" y="5" width="1" height="1"/>
        <rect x="4" y="5" width="1" height="1"/>
        <rect x="8" y="5" width="1" height="1"/>
        <rect x="2" y="8" width="3" height="3"/>
        <rect x="6" y="8" width="1" height="1"/>
        <rect x="8" y="8" width="3" height="3"/>
        <!-- Center pattern -->
        <rect x="14" y="2" width="3" height="3"/>
        <rect x="17" y="2" width="1" height="1"/>
        <rect x="20" y="2" width="3" height="3"/>
        <rect x="14" y="5" width="1" height="1"/>
        <rect x="16" y="5" width="1" height="1"/>
        <rect x="20" y="5" width="1" height="1"/>
        <rect x="14" y="8" width="3" height="3"/>
        <rect x="18" y="8" width="1" height="1"/>
        <rect x="20" y="8" width="3" height="3"/>
        <!-- Bottom patterns -->
        <rect x="2" y="14" width="3" height="3"/>
        <rect x="6" y="14" width="1" height="1"/>
        <rect x="8" y="14" width="3" height="3"/>
        <rect x="2" y="17" width="1" height="1"/>
        <rect x="4" y="17" width="1" height="1"/>
        <rect x="8" y="17" width="1" height="1"/>
        <rect x="2" y="20" width="3" height="3"/>
        <rect x="5" y="20" width="1" height="1"/>
        <rect x="8" y="20" width="3" height="3"/>
        <!-- Random data pattern -->
        <rect x="14" y="14" width="2" height="2"/>
        <rect x="18" y="14" width="2" height="2"/>
        <rect x="22" y="14" width="2" height="2"/>
        <rect x="16" y="18" width="2" height="2"/>
        <rect x="20" y="18" width="2" height="2"/>
        <rect x="14" y="22" width="2" height="2"/>
        <rect x="18" y="22" width="2" height="2"/>
      </g>
    </svg>
  `;

  return (
    <div className="relative">
      <button
        onClick={() => setShowQR(!showQR)}
        className="flex items-center gap-2 text-sm text-white/70 hover:text-brand-gold transition-fast"
      >
        <span className="text-brand-gold">📱</span>
        {t("scanQR")}
      </button>

      {showQR && (
        <div className="absolute bottom-full left-0 mb-2 p-4 bg-white rounded-xl shadow-3d animate-fade-in z-50">
          <div className="w-32 h-32 bg-white rounded-lg overflow-hidden mb-2">
            {/* Simple QR placeholder - in production use a real QR library */}
            <div className="w-full h-full bg-gradient-to-br from-brand-green to-brand-green-dark flex items-center justify-center">
              <div className="text-center text-white p-2">
                <div className="text-3xl mb-1">📱</div>
                <div className="text-[8px] leading-tight">Scan to chat on WhatsApp</div>
                <div className="text-[7px] mt-1 opacity-70">+92 333 4818866</div>
              </div>
            </div>
          </div>
          <p className="text-brand-green text-xs text-center font-semibold">WhatsApp QR</p>
          <a
            href="https://wa.me/923334818866"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block text-center bg-green-500 text-white text-xs py-1.5 rounded-lg hover:bg-green-600 transition-fast"
          >
            Open WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}
