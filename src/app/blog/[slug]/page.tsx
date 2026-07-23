import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type Props = {
  params: Promise<{ slug: string }>;
};

async function getPost(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("blog_posts")
    .select("id, title, slug, excerpt, content, imageUrl:image_url, createdAt:created_at")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();
  return data;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return { title: "Post Not Found | EHN Blog" };
  }

  return {
    title: `${post.title} | EHN Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-green py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Link href="/blog" className="text-brand-gold text-sm font-semibold mb-4 inline-block hover:text-brand-gold-light transition-colors">
            ← Back to Blog
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-white font-heading mb-4">{post.title}</h1>
          <div className="text-white/60 text-sm">
            {new Date(post.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
          </div>
        </div>
      </section>

      {/* Featured image */}
      {post.imageUrl && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-10 relative">
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full h-64 sm:h-96 object-cover rounded-2xl shadow-lg"
          />
        </div>
      )}

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="prose prose-lg max-w-none">
            {post.content.split("\n\n").map((paragraph: string, idx: number) => {
              if (paragraph.startsWith("## ")) {
                return <h2 key={idx} className="text-2xl font-bold text-brand-green font-heading mt-8 mb-4">{paragraph.replace("## ", "")}</h2>;
              }
              if (paragraph.match(/^\d\./)) {
                return (
                  <div key={idx} className="my-2 text-brand-text-light leading-relaxed pl-4 border-l-2 border-brand-gold">
                    {paragraph}
                  </div>
                );
              }
              return <p key={idx} className="text-brand-text-light leading-relaxed mb-4">{paragraph}</p>;
            })}
          </div>

          {/* CTA */}
          <div className="mt-12 bg-brand-cream rounded-2xl p-8 text-center">
            <h3 className="text-xl font-bold text-brand-green mb-3">Need Expert Advice?</h3>
            <p className="text-brand-text-light mb-6">Contact our team for personalized property consultation.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="bg-brand-green hover:bg-brand-green-dark text-white px-6 py-2.5 rounded-full font-semibold transition-colors">
                Contact Us
              </Link>
              <a href="https://wa.me/923334818866" target="_blank" rel="noopener noreferrer" className="bg-green-500 hover:bg-green-600 text-white px-6 py-2.5 rounded-full font-semibold transition-colors">
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
