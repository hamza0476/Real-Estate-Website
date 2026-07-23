import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import PropertiesClient from "@/components/PropertiesClient";

export const metadata: Metadata = {
  title: "Properties | EHN Property Solutions",
  description: "Browse verified properties for sale and rent in DHA, Bahria Town, Lake City and other premium locations in Lahore.",
};

export const dynamic = "force-dynamic";

const fallbackProperties = [
  {
    id: 1,
    title: "Luxury Villa in DHA Phase 10",
    location: "DHA Phase 10, Lahore",
    size: "5 Marla",
    price: "Rs. 95 Lac",
    description: "Beautifully designed 5 Marla house with modern architecture, 3 bedrooms, 3 bathrooms, imported kitchen, car porch, and premium finishes throughout.",
    imageUrl: "https://images.pexels.com/photos/7031600/pexels-photo-7031600.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    featured: true,
    propertyType: "residential" as const,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Premium Residence in Bahria Town",
    location: "Bahria Town, Lahore",
    size: "10 Marla",
    price: "Rs. 2.25 Crore",
    description: "Spacious 10 Marla house with 4 bedrooms, modern kitchen, TV lounge, drawing room, landscaped garden, and servant quarters.",
    imageUrl: "https://images.pexels.com/photos/7031594/pexels-photo-7031594.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    featured: true,
    propertyType: "residential" as const,
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: "Grand Estate in Lake City",
    location: "Lake City, Lahore",
    size: "1 Kanal",
    price: "Rs. 4.75 Crore",
    description: "Magnificent 1 Kanal property featuring 5 bedrooms, servant quarters, premium interior design with Italian marble.",
    imageUrl: "https://images.pexels.com/photos/7031581/pexels-photo-7031581.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    featured: true,
    propertyType: "residential" as const,
    createdAt: new Date().toISOString(),
  },
  {
    id: 4,
    title: "Modern House in DHA Phase 6",
    location: "DHA Phase 6, Lahore",
    size: "10 Marla",
    price: "Rs. 3.50 Crore",
    description: "Contemporary 10 Marla house with 4 bedrooms, modern open-plan kitchen, spacious living areas, and beautiful garden.",
    imageUrl: "https://images.pexels.com/photos/7031602/pexels-photo-7031602.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    featured: false,
    propertyType: "residential" as const,
    createdAt: new Date().toISOString(),
  },
  {
    id: 5,
    title: "Elegant Bungalow in Bahria Orchard",
    location: "Bahria Orchard, Lahore",
    size: "5 Marla",
    price: "Rs. 1.10 Crore",
    description: "Elegant 5 Marla bungalow with 3 bedrooms, designer kitchen, rooftop terrace, and secure gated community.",
    imageUrl: "https://images.pexels.com/photos/7031598/pexels-photo-7031598.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    featured: false,
    propertyType: "residential" as const,
    createdAt: new Date().toISOString(),
  },
  {
    id: 6,
    title: "Commercial Plaza in DHA Phase 5",
    location: "DHA Phase 5, Lahore",
    size: "4 Marla (Commercial)",
    price: "Rs. 8.50 Crore",
    description: "Prime commercial property on main boulevard with excellent foot traffic. Ideal for retail, offices, or restaurant.",
    imageUrl: "https://images.pexels.com/photos/7174113/pexels-photo-7174113.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    featured: false,
    propertyType: "commercial" as const,
    createdAt: new Date().toISOString(),
  },
];

export default async function PropertiesPage() {
  let allProperties: typeof fallbackProperties = fallbackProperties;

  const supabase = await createClient();
  const { data: dbProperties } = await supabase
    .from("properties")
    .select("id, title, location, size, price, description, imageUrl:image_url, featured, propertyType:property_type, createdAt:created_at")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (dbProperties && dbProperties.length > 0) {
    allProperties = dbProperties.map((p) => ({
      ...p,
      featured: p.featured ?? false,
      propertyType: p.propertyType as "residential" | "commercial",
    }));
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-green via-brand-green-dark to-brand-green py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white font-heading mb-4">Our Properties</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">Browse our collection of verified properties in premium locations</p>
        </div>
      </section>

      {/* Properties Grid with Search */}
      <section className="py-16 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <PropertiesClient initialProperties={allProperties} />
        </div>
      </section>
    </div>
  );
}
