import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import LiveChat from "@/components/LiveChat";

export const metadata: Metadata = {
  title: "Elite Horizon Nexus Property Solutions | Building Connections. Creating Legacies.",
  description: "EHN Property Solutions — Buy, Sell, Rent, Construction & Development. Your trusted real estate partner in Lahore, Pakistan.",
  keywords: "real estate, property, DHA, Bahria Town, Lake City, Lahore, Pakistan, buy property, sell property, construction",
  authors: [{ name: "Elite Horizon Nexus" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#2d8a5e",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://images.pexels.com" />
        <link rel="dns-prefetch" href="https://images.pexels.com" />
      </head>
      <body className="bg-brand-white text-brand-text antialiased">
        <LanguageProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
          <LiveChat />
        </LanguageProvider>
      </body>
    </html>
  );
}
