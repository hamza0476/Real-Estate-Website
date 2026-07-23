import { createClient } from "@/lib/supabase/server";
import { idParamSchema } from "@/lib/validations";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const idParsed = idParamSchema.safeParse({ id });
    if (!idParsed.success) {
      return Response.json({ error: "Invalid review ID" }, { status: 400 });
    }

    const body = await request.json();
    const { approved } = body;

    const supabase = await createClient();
    const { error } = await supabase
      .from("testimonials")
      .update({ approved: approved ?? false })
      .eq("id", parseInt(id));

    if (error) throw error;

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Failed to update review" }, { status: 500 });
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const idParsed = idParamSchema.safeParse({ id });
    if (!idParsed.success) {
      return Response.json({ error: "Invalid review ID" }, { status: 400 });
    }

    const supabase = await createClient();
    const { error } = await supabase.from("testimonials").delete().eq("id", parseInt(id));

    if (error) throw error;

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Failed to delete review" }, { status: 500 });
  }
}
