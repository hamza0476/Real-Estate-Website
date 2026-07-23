"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Appointment = {
  id: number;
  name: string;
  email: string | null;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes: string | null;
  status: string;
  isRead: boolean;
  createdAt: string;
};

type AppointmentsPanelProps = {
  appointments: Appointment[];
  setAppointments: (appointments: Appointment[]) => void;
};

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  pending: { label: "Pending", color: "text-yellow-700", bg: "bg-yellow-100" },
  confirmed: { label: "Confirmed", color: "text-blue-700", bg: "bg-blue-100" },
  completed: { label: "Completed", color: "text-green-700", bg: "bg-green-100" },
  cancelled: { label: "Cancelled", color: "text-red-700", bg: "bg-red-100" },
};

export default function AppointmentsPanel({
  appointments,
  setAppointments,
}: AppointmentsPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<string>("all");

  const filtered = appointments.filter((a) => {
    const matchesSearch =
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.service.toLowerCase().includes(searchQuery.toLowerCase());
    if (filter === "all") return matchesSearch;
    return matchesSearch && a.status === filter;
  });

  const updateStatus = async (id: number, status: string) => {
    const supabase = createClient();
    const { error } = await supabase
      .from("appointments")
      .update({ status })
      .eq("id", id);
    if (!error) {
      setAppointments(
        appointments.map((a) => (a.id === id ? { ...a, status } : a))
      );
    }
  };

  const pendingCount = appointments.filter((a) => a.status === "pending").length;
  const confirmedCount = appointments.filter((a) => a.status === "confirmed").length;
  const completedCount = appointments.filter((a) => a.status === "completed").length;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Appointments</h2>
          <p className="text-gray-500 text-sm">Manage bookings from your website</p>
        </div>
      </div>

      {/* Quick Filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        {[
          { key: "all", label: "All", count: appointments.length },
          { key: "pending", label: "Pending", count: pendingCount },
          { key: "confirmed", label: "Confirmed", count: confirmedCount },
          { key: "completed", label: "Completed", count: completedCount },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === f.key
                ? "bg-brand-green text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {f.label} ({f.count})
          </button>
        ))}
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by name or service..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-brand-green outline-none text-sm"
        />
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <div className="text-4xl mb-2">📅</div>
            <p>No appointments found</p>
          </div>
        ) : (
          filtered.map((appt) => {
            const sc = statusConfig[appt.status] || statusConfig.pending;
            return (
              <div
                key={appt.id}
                className="bg-white border border-gray-200 rounded-xl p-5"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white bg-blue-500">
                      {appt.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">{appt.name}</h3>
                      <p className="text-gray-500 text-sm">
                        {appt.email || "No email"} · {appt.phone}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold ${sc.bg} ${sc.color}`}
                  >
                    {sc.label}
                  </span>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 mt-3">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                    <div>
                      <span className="text-gray-500">Service</span>
                      <p className="font-medium text-gray-800 capitalize">
                        {appt.service}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-500">Date</span>
                      <p className="font-medium text-gray-800">{appt.date}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Time</span>
                      <p className="font-medium text-gray-800">{appt.time}</p>
                    </div>
                  </div>
                  {appt.notes && (
                    <div className="mt-3 pt-3 border-t border-blue-100">
                      <span className="text-gray-500 text-sm">Notes</span>
                      <p className="text-gray-800 text-sm">{appt.notes}</p>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {appt.status === "pending" && (
                    <button
                      onClick={() => updateStatus(appt.id, "confirmed")}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all"
                    >
                      Confirm
                    </button>
                  )}
                  {appt.status === "confirmed" && (
                    <button
                      onClick={() => updateStatus(appt.id, "completed")}
                      className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all"
                    >
                      Complete
                    </button>
                  )}
                  {(appt.status === "pending" || appt.status === "confirmed") && (
                    <button
                      onClick={() => updateStatus(appt.id, "cancelled")}
                      className="bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                    >
                      Cancel
                    </button>
                  )}
                  {appt.phone && (
                    <a
                      href={`https://wa.me/${appt.phone.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-50 hover:bg-green-100 text-green-600 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                    >
                      WhatsApp
                    </a>
                  )}
                  {appt.phone && (
                    <a
                      href={`tel:${appt.phone}`}
                      className="bg-purple-50 hover:bg-purple-100 text-purple-600 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                    >
                      Call
                    </a>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
