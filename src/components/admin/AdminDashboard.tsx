"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import PropertyManager from "./PropertyManager";
import MessagesPanel from "./MessagesPanel";
import AppointmentsPanel from "./AppointmentsPanel";
import ReviewsPanel from "./ReviewsPanel";

type Property = {
  id: number;
  title: string;
  location: string;
  size: string;
  price: string;
  description: string;
  imageUrl: string;
  featured: boolean;
  propertyType: string;
  createdAt: string;
};

type Message = {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
};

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

type Review = {
  id: number;
  name: string;
  rating: number;
  review: string;
  createdAt: string;
};

type AdminDashboardProps = {
  initialProperties: Property[];
  initialMessages: Message[];
  initialAppointments: Appointment[];
  initialReviews: Review[];
};

const baseTabs = [
  { id: "properties", label: "Properties", icon: "🏠" },
  { id: "messages", label: "Messages", icon: "💬" },
  { id: "appointments", label: "Appointments", icon: "📅" },
  { id: "reviews", label: "Reviews", icon: "⭐" },
];

export default function AdminDashboard({
  initialProperties,
  initialMessages,
  initialAppointments,
  initialReviews,
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("properties");
  const [properties, setProperties] = useState(initialProperties);
  const [messages, setMessages] = useState(initialMessages);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [reviews, setReviews] = useState(initialReviews);
  const [newCount, setNewCount] = useState(0);
  const [liveConnected, setLiveConnected] = useState(false);

  // Realtime: instantly reflect new leads/appointments without a page refresh
  useEffect(() => {
    const supabase = createClient();

    const channel = supabase
      .channel("admin-live-updates")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "contact_submissions" },
        (payload) => {
          setMessages((prev) => [payload.new as Message, ...prev]);
          setNewCount((c) => c + 1);
        }
      )
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "appointments" },
        (payload) => {
          setAppointments((prev) => [payload.new as Appointment, ...prev]);
          setNewCount((c) => c + 1);
        }
      )
      .subscribe((status) => {
        setLiveConnected(status === "SUBSCRIBED");
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  const tabs = baseTabs.map((tab) => {
    if (tab.id === "messages") return { ...tab, label: `Messages (${messages.length})` };
    if (tab.id === "appointments") return { ...tab, label: `Appointments (${appointments.length})` };
    return tab;
  });

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Admin Header */}
      <div className="bg-brand-green-dark text-white py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-gold rounded-lg flex items-center justify-center">
              <span className="text-brand-green-dark font-bold">EHN</span>
            </div>
            <div>
              <h1 className="font-bold text-lg">Admin Dashboard</h1>
              <div className="flex items-center gap-1.5 text-xs text-white/60">
                <span className={`w-1.5 h-1.5 rounded-full ${liveConnected ? "bg-green-400" : "bg-gray-400"}`} />
                {liveConnected ? "Live updates on" : "Connecting..."}
                {newCount > 0 && <span className="text-brand-gold-light ml-1">· {newCount} new</span>}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-white/70 hover:text-white text-sm">
              Back to Website
            </Link>
            <button onClick={handleLogout} className="text-white/70 hover:text-white text-sm">
              Log Out
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="text-3xl font-bold text-brand-green">{properties.length}</div>
            <div className="text-gray-500 text-sm">Properties</div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="text-3xl font-bold text-blue-600">{appointments.length}</div>
            <div className="text-gray-500 text-sm">Appointments</div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="text-3xl font-bold text-purple-600">{messages.length}</div>
            <div className="text-gray-500 text-sm">Messages</div>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="text-3xl font-bold text-yellow-600">{reviews.length}</div>
            <div className="text-gray-500 text-sm">Reviews</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex border-b border-gray-100 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id === "messages" || tab.id === "appointments") setNewCount(0);
                }}
                className={`flex-1 px-4 py-4 text-sm font-medium transition-all flex items-center justify-center gap-2 whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-brand-green text-white"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === "properties" && (
              <PropertyManager properties={properties} setProperties={setProperties} />
            )}
            {activeTab === "messages" && <MessagesPanel messages={messages} />}
            {activeTab === "appointments" && (
              <AppointmentsPanel appointments={appointments} setAppointments={setAppointments} />
            )}
            {activeTab === "reviews" && (
              <ReviewsPanel reviews={reviews} setReviews={setReviews} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
