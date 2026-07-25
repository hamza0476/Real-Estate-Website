import { createClient } from "@/lib/supabase/server";
import { reviewSchema } from "@/lib/validations";
import { checkRateLimit } from "@/lib/rate-limit";

function getClientIp(request: Request): string {
  const xff = request.headers.get("x-forwarded-for");
  const xreal = request.headers.get("x-real-ip");
  if (xff) return xff.split(",")[0].trim();
  if (xreal) return xreal.trim();
  return "unknown";
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const { allowed, retryAfter } = checkRateLimit(`review:${ip}`);
  if (!allowed) {
    return Response.json(
      { error: `Too many requests. Try again in ${Math.ceil(retryAfter / 60)} minutes.` },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = reviewSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    const { name, rating, review } = parsed.data;

    const supabase = await createClient();
    const { error } = await supabase
      .from("testimonials")
      .insert({
        name,
        rating,
        review,
        approved: false,
      });

    if (error) throw error;

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Failed to submit review" }, { status: 500 });
  }
}
