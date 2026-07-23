import { createClient } from "@/lib/supabase/server";
import HomeClient from "@/components/HomeClient";

const services = [
  { icon: "🏡", title: "Buy Property", titleUr: "پراپرٹی خریدیں", desc: "Find your dream home from our curated collection of verified properties across prime locations.", descUr: "ہماری تصدیق شدہ پراپرٹیز میں سے اپنا خوابوں کا گھر تلاش کریں۔" },
  { icon: "🏢", title: "Sell Property", titleUr: "پراپرٹی بیچیں", desc: "Get the best value for your property with our expert market analysis and vast buyer network.", descUr: "ہمارے ماہر تجزیے سے اپنی پراپرٹی کی بہترین قیمت حاصل کریں۔" },
  { icon: "🔑", title: "Rent Property", titleUr: "کرایہ پر لیں", desc: "Premium rental properties for residential and commercial needs with flexible terms.", descUr: "رہائشی اور کمرشل ضروریات کے لیے پریمیم کرایہ پراپرٹیز۔" },
  { icon: "🏗️", title: "Construction", titleUr: "تعمیرات", desc: "Complete construction solutions from grey structure to turnkey projects.", descUr: "گرے سٹرکچر سے ٹرن کی پروجیکٹس تک مکمل تعمیراتی خدمات۔" },
  { icon: "⚖️", title: "Legal Advisory", titleUr: "قانونی مشاورت", desc: "Expert legal guidance for property documentation and dispute resolution.", descUr: "پراپرٹی دستاویزات کے لیے ماہر قانونی رہنمائی۔" },
  { icon: "📈", title: "Investment", titleUr: "سرمایہ کاری", desc: "Strategic investment advice to maximize your returns in real estate.", descUr: "زیادہ سے زیادہ منافع کے لیے سرمایہ کاری کا مشورہ۔" },
];

const whyChooseUs = [
  { icon: "✔️", text: "Trusted Company", textUr: "قابل اعتماد کمپنی" },
  { icon: "✔️", text: "Verified Properties", textUr: "تصدیق شدہ پراپرٹیز" },
  { icon: "✔️", text: "Transparent Deals", textUr: "شفاف سودے" },
  { icon: "✔️", text: "Expert Team", textUr: "ماہر ٹیم" },
  { icon: "✔️", text: "Fast Documentation", textUr: "تیز دستاویزات" },
  { icon: "✔️", text: "Investment Guidance", textUr: "سرمایہ کاری رہنمائی" },
];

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

export default async function HomePage() {
  let featuredProperties: Property[] = [];
  let reviews: Review[] = [];

  try {
    const supabase = await createClient();
    const [{ data: featuredData }, { data: reviewsData }] = await Promise.all([
      supabase
        .from("properties")
        .select("id, title, location, size, price, description, imageUrl:image_url, featured, propertyType:property_type, createdAt:created_at")
        .eq("featured", true)
        .eq("is_active", true)
        .limit(3),
      supabase
        .from("testimonials")
        .select("id, name, rating, review, createdAt:created_at")
        .eq("approved", true)
        .order("created_at", { ascending: false })
        .limit(4),
    ]);

    featuredProperties = featuredData ?? [];
    reviews = reviewsData ?? [];
  } catch {
    // Database may not be available — fall through to fallback data
  }

  // Fallback demo data — shown only until real content is added via /admin
  if (featuredProperties.length === 0) {
    featuredProperties = [
      { id: 1, title: "Luxury Villa in DHA Phase 10", location: "DHA Phase 10, Lahore", size: "5 Marla", price: "Rs. 95 Lac", description: "Beautifully designed 5 Marla house with modern architecture, 3 bedrooms, and premium finishes.", imageUrl: "https://images.pexels.com/photos/7031600/pexels-photo-7031600.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", featured: true, propertyType: "residential", createdAt: new Date().toISOString() },
      { id: 2, title: "Premium Residence in Bahria Town", location: "Bahria Town, Lahore", size: "10 Marla", price: "Rs. 2.25 Crore", description: "Spacious 10 Marla house in Bahria Town with 4 bedrooms, modern kitchen, and landscaped garden.", imageUrl: "https://images.pexels.com/photos/7031594/pexels-photo-7031594.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", featured: true, propertyType: "residential", createdAt: new Date().toISOString() },
      { id: 3, title: "Grand Estate in Lake City", location: "Lake City, Lahore", size: "1 Kanal", price: "Rs. 4.75 Crore", description: "Magnificent 1 Kanal property with 5 bedrooms, servant quarters, and premium interior design.", imageUrl: "https://images.pexels.com/photos/7031581/pexels-photo-7031581.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", featured: true, propertyType: "residential", createdAt: new Date().toISOString() },
    ];
  }

  if (reviews.length === 0) {
    reviews = [
      { id: 1, name: "Ahmed Khan", rating: 5, review: "Excellent service! EHN helped me find the perfect home in DHA. The entire process was smooth and professional.", createdAt: new Date().toISOString() },
      { id: 2, name: "Sara Malik", rating: 5, review: "The entire deal was completed transparently. I highly recommend EHN Property Solutions for anyone looking to invest.", createdAt: new Date().toISOString() },
      { id: 3, name: "Usman Ali", rating: 4, review: "Great team of professionals. They guided me through every step of the property buying process. Very trustworthy.", createdAt: new Date().toISOString() },
      { id: 4, name: "Fatima Noor", rating: 5, review: "Sold my property at the best market rate. Their network of buyers is impressive. Thank you EHN!", createdAt: new Date().toISOString() },
    ];
  }

  return (
    <HomeClient
      services={services}
      whyChooseUs={whyChooseUs}
      featuredProperties={featuredProperties}
      reviews={reviews}
    />
  );
}
