import { createClient } from "@/lib/supabase/server";
import { reviewSchema } from "@/lib/validations";

export async function POST(request: Request) {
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
