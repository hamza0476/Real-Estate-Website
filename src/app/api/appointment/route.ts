import { createClient } from "@/lib/supabase/server";
import { appointmentSchema } from "@/lib/validations";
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
  const { allowed, retryAfter } = checkRateLimit(`appointment:${ip}`);
  if (!allowed) {
    return Response.json(
      { error: `Too many requests. Try again in ${Math.ceil(retryAfter / 60)} minutes.` },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = appointmentSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    const { name, email, phone, service, date, time, message } = parsed.data;

    const supabase = await createClient();
    const { error } = await supabase.from("appointments").insert({
      name,
      email: email || null,
      phone,
      service,
      appointment_date: date,
      appointment_time: time,
      notes: message || null,
    });

    if (error) throw error;

    return Response.json({ success: true, message: "Appointment booked successfully" });
  } catch {
    return Response.json({ error: "Failed to book appointment" }, { status: 500 });
  }
}
