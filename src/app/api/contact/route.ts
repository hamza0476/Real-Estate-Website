import { createClient } from "@/lib/supabase/server";
import { contactFormSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    const { name, email, phone, message } = parsed.data;

    const supabase = await createClient();
    const { error } = await supabase.from("contact_submissions").insert({
      name,
      email,
      phone: phone || null,
      message,
    });

    if (error) throw error;

    return Response.json({ success: true, message: "Contact submission received" });
  } catch {
    return Response.json({ error: "Failed to submit contact form" }, { status: 500 });
  }
}
