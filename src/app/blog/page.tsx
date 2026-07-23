import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Blog & News | EHN Property Solutions",
  description: "Property tips, market updates, and investment advice from EHN Property Solutions.",
};

export const dynamic = "force-dynamic";

const fallbackPosts = [
  {
    id: 1,
    title: "Top 5 Areas to Invest in Lahore Real Estate in 2026",
    slug: "top-5-areas-invest-lahore-2026",
    excerpt: "Discover the best neighborhoods and housing societies in Lahore that are offering the highest returns on investment this year.",
    content: "",
    imageUrl: "https://images.pexels.com/photos/7031602/pexels-photo-7031602.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    createdAt: new Date("2026-01-15").toISOString(),
  },
  {
    id: 2,
    title: "DHA Files: A Complete Guide for New Investors",
    slug: "dha-files-complete-guide",
    excerpt: "Everything you need to know about investing in DHA files — types, risks, returns, and expert tips for maximizing your investment.",
    content: "",
    imageUrl: "https://images.pexels.com/photos/7031594/pexels-photo-7031594.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    createdAt: new Date("2026-01-10").toISOString(),
  },
  {
    id: 3,
    title: "10 Things to Check Before Buying a House in Pakistan",
    slug: "10-things-check-before-buying-house",
    excerpt: "From property documentation to structural inspection — here is your complete checklist before making the biggest purchase of your life.",
    content: "",
    imageUrl: "https://images.pexels.com/photos/7031581/pexels-photo-7031581.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    createdAt: new Date("2026-01-05").toISOString(),
  },
  {
    id: 4,
    title: "Construction Costs in Lahore: 2026 Updated Rates",
    slug: "construction-costs-lahore-2026",
    excerpt: "A detailed breakdown of current construction costs per square foot in Lahore, including material prices and labor charges.",
    content: "",
    imageUrl: "https://images.pexels.com/photos/31197870/pexels-photo-31197870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    createdAt: new Date("2025-12-28").toISOString(),
  },
  {
    id: 5,
    title: "Bahria Town vs DHA: Which is Better for Investment?",
    slug: "bahria-town-vs-dha-investment",
    excerpt: "A comprehensive comparison of Pakistan's two premier housing societies to help you make an informed investment decision.",
    content: "",
    imageUrl: "https://images.pexels.com/photos/7031600/pexels-photo-7031600.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    createdAt: new Date("2025-12-20").toISOString(),
  },
  {
    id: 6,
    title: "How to Rent Out Your Property for Maximum Income",
    slug: "rent-property-maximum-income",
    excerpt: "Expert tips on how to prepare, price, and market your rental property to attract quality tenants and maximize rental income.",
    content: "",
    imageUrl: "https://images.pexels.com/photos/8082243/pexels-photo-8082243.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    createdAt: new Date("2025-12-15").toISOString(),
  },
];

export default async function BlogPage() {
  let posts: typeof fallbackPosts = fallbackPosts;

  try {
    const supabase = await createClient();
    const { data: dbPosts } = await supabase
      .from("blog_posts")
      .select("id, title, slug, excerpt, content, imageUrl:image_url, createdAt:created_at")
      .eq("is_published", true)
      .order("created_at", { ascending: false });

    if (dbPosts && dbPosts.length > 0) {
      posts = dbPosts.map((p) => ({
        ...p,
        imageUrl: p.imageUrl ?? "",
      }));
    }
  } catch {
    // Database may not be available — use fallback data
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-green py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white font-heading mb-4">Blog & News</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">Property tips, market updates, and investment advice</p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-brand-green text-white px-3 py-1 rounded-full text-xs font-semibold">
                    📰 Blog
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-brand-text-light text-xs mb-2">
                    {new Date(post.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                  </div>
                  <h2 className="font-bold text-lg text-brand-green mb-2 group-hover:text-brand-gold transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-brand-text-light text-sm leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-brand-gold font-semibold text-sm hover:text-brand-gold-dark transition-colors inline-flex items-center gap-1"
                  >
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
