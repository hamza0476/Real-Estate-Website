import { createClient } from "@/lib/supabase/server";
import { propertySchema, idParamSchema } from "@/lib/validations";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PUT(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const idParsed = idParamSchema.safeParse({ id });
    if (!idParsed.success) {
      return Response.json({ error: "Invalid property ID" }, { status: 400 });
    }

    const body = await request.json();
    const parsed = propertySchema.safeParse(body);
    if (!parsed.success) {
      return Response.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    const { title, location, size, price, description, imageUrl, featured, propertyType } = parsed.data;

    const supabase = await createClient();
    const { error } = await supabase
      .from("properties")
      .update({
        title,
        location,
        size,
        price,
        description,
        image_url: imageUrl,
        featured: featured || false,
        property_type: propertyType || "residential",
      })
      .eq("id", parseInt(id));

    if (error) throw error;

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Failed to update property" }, { status: 500 });
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const idParsed = idParamSchema.safeParse({ id });
    if (!idParsed.success) {
      return Response.json({ error: "Invalid property ID" }, { status: 400 });
    }

    const supabase = await createClient();
    const { error } = await supabase.from("properties").delete().eq("id", parseInt(id));

    if (error) throw error;

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Failed to delete property" }, { status: 500 });
  }
}
