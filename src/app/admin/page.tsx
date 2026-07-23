import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard | EHN Property Solutions",
  description: "Admin panel for managing properties, appointments, messages, and reviews.",
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  let properties: unknown[] = [];
  let messages: unknown[] = [];
  let appointments: unknown[] = [];
  let reviews: unknown[] = [];

  try {
    const supabase = await createClient();
    const results = await Promise.all([
      supabase
        .from("properties")
        .select("id, title, location, size, price, description, imageUrl:image_url, featured, propertyType:property_type, createdAt:created_at")
        .order("created_at", { ascending: false }),
      supabase
        .from("contact_submissions")
        .select("id, name, email, phone, message, isRead:is_read, createdAt:created_at")
        .order("created_at", { ascending: false }),
      supabase
        .from("appointments")
        .select("id, name, email, phone, service, date:appointment_date, time:appointment_time, notes, status, isRead:is_read, createdAt:created_at")
        .order("created_at", { ascending: false }),
      supabase
        .from("testimonials")
        .select("id, name, rating, review, approved, createdAt:created_at")
        .order("created_at", { ascending: false }),
    ]);

    properties = results[0].data ?? [];
    messages = results[1].data ?? [];
    appointments = results[2].data ?? [];
    reviews = results[3].data ?? [];
  } catch {
    // Database may not be available — render with empty data
  }

  return (
    <AdminDashboard
      initialProperties={properties as never[]}
      initialMessages={messages as never[]}
      initialAppointments={appointments as never[]}
      initialReviews={reviews as never[]}
    />
  );
}
