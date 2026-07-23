import { createClient } from "@/lib/supabase/server";
import { propertySchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = propertySchema.safeParse(body);

    if (!parsed.success) {
      return Response.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    const { title, location, size, price, description, imageUrl, featured, propertyType } = parsed.data;

    const supabase = await createClient();
    const { data, error } = await supabase
      .from("properties")
      .insert({
        title,
        location,
        size,
        price,
        description,
        image_url: imageUrl,
        featured: featured || false,
        property_type: propertyType || "residential",
      })
      .select("id")
      .single();

    if (error) throw error;

    return Response.json({ success: true, id: data.id });
  } catch {
    return Response.json({ error: "Failed to create property" }, { status: 500 });
  }
}
