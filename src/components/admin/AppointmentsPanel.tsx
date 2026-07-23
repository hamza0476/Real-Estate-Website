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
  createdAt: string;
};

type AppointmentsPanelProps = {
  appointments: Appointment[];
  setAppointments: (appointments: Appointment[]) => void;
};

const statusStyles: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-blue-100 text-blue-700",
  completed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

export default function AppointmentsPanel({ appointments, setAppointments }: AppointmentsPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = appointments.filter(a =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.service.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const updateStatus = async (id: number, status: string) => {
    const supabase = createClient();
    const { error } = await supabase.from("appointments").update({ status }).eq("id", id);
    if (!error) {
      setAppointments(appointments.map(a => (a.id === id ? { ...a, status } : a)));
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Appointments</h2>
          <p className="text-gray-500 text-sm">Bookings from the appointment form</p>
        </div>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by name or service..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-green outline-none text-sm"
        />
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <div className="text-4xl mb-2">📅</div>
            <p>No appointments yet</p>
          </div>
        ) : (
          filtered.map((appt) => (
            <div key={appt.id} className="bg-white border border-gray-200 rounded-xl p-5">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white bg-blue-500">
                    {appt.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{appt.name}</h3>
                    <p className="text-gray-500 text-sm">{appt.email || "No email provided"}</p>
                  </div>
                </div>
                <select
                  value={appt.status}
                  onChange={(e) => updateStatus(appt.id, e.target.value)}
                  className={`px-2 py-1 rounded text-xs font-medium border-0 outline-none ${statusStyles[appt.status] || "bg-gray-100 text-gray-700"}`}
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div className="bg-blue-50 rounded-lg p-4 mt-3">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                  <div>
                    <span className="text-gray-500">Service:</span>
                    <p className="font-medium text-gray-800 capitalize">{appt.service}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Date:</span>
                    <p className="font-medium text-gray-800">{appt.date}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Time:</span>
                    <p className="font-medium text-gray-800">{appt.time}</p>
                  </div>
                </div>
                {appt.notes && (
                  <div className="mt-3 pt-3 border-t border-blue-100">
                    <span className="text-gray-500 text-sm">Notes:</span>
                    <p className="text-gray-800 text-sm">{appt.notes}</p>
                  </div>
                )}
              </div>

              <div className="flex gap-2 mt-4">
                <a
                  href={`https://wa.me/${appt.phone?.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-50 hover:bg-green-100 text-green-600 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                >
                  WhatsApp
                </a>
                <a
                  href={`tel:${appt.phone}`}
                  className="bg-purple-50 hover:bg-purple-100 text-purple-600 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                >
                  Call
                </a>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
