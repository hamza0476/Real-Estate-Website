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
      return Response.json({ error: "Invalid message ID" }, { status: 400 });
    }

    const body = await request.json();
    const { is_read } = body;

    const supabase = await createClient();
    const { error } = await supabase
      .from("contact_submissions")
      .update({ is_read: is_read ?? true })
      .eq("id", parseInt(id));

    if (error) throw error;

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Failed to update message" }, { status: 500 });
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const idParsed = idParamSchema.safeParse({ id });
    if (!idParsed.success) {
      return Response.json({ error: "Invalid message ID" }, { status: 400 });
    }

    const supabase = await createClient();
    const { error } = await supabase.from("contact_submissions").delete().eq("id", parseInt(id));

    if (error) throw error;

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Failed to delete message" }, { status: 500 });
  }
}
