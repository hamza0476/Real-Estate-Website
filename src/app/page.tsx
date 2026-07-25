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
    // Database may not be available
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
