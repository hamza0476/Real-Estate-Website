"use client";

import { useState } from "react";

type Message = {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  isRead: boolean;
  createdAt: string;
};

type MessagesPanelProps = {
  messages: Message[];
  setMessages: (messages: Message[]) => void;
};

export default function MessagesPanel({ messages, setMessages }: MessagesPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");

  const filteredMessages = messages.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.message.toLowerCase().includes(searchQuery.toLowerCase());
    if (filter === "unread") return matchesSearch && !m.isRead;
    if (filter === "read") return matchesSearch && m.isRead;
    return matchesSearch;
  });

  const markAsRead = async (id: number) => {
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_read: true }),
      });
      if (res.ok) {
        setMessages(messages.map((m) => (m.id === id ? { ...m, isRead: true } : m)));
      }
    } catch {
      // silent
    }
  };

  const markAllRead = async () => {
    const unreadIds = messages.filter((m) => !m.isRead).map((m) => m.id);
    await Promise.all(
      unreadIds.map((id) =>
        fetch(`/api/admin/messages/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ is_read: true }),
        })
      )
    );
    setMessages(messages.map((m) => ({ ...m, isRead: true })));
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this message?")) return;
    try {
      const res = await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
      if (res.ok) {
        setMessages(messages.filter((m) => m.id !== id));
      }
    } catch {
      // silent
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Messages</h2>
          <p className="text-gray-500 text-sm">Contact form submissions</p>
        </div>
        {messages.some((m) => !m.isRead) && (
          <button
            onClick={markAllRead}
            className="bg-brand-green hover:bg-brand-green-dark text-white px-4 py-2 rounded-lg text-sm font-medium transition-all"
          >
            Mark All Read
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search by name, email, or message..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 focus:border-brand-green outline-none text-sm"
        />
        <div className="flex gap-2">
          {(["all", "unread", "read"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                filter === f
                  ? "bg-brand-green text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredMessages.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <div className="text-4xl mb-2">📭</div>
            <p>No messages yet</p>
          </div>
        ) : (
          filteredMessages.map((msg) => (
            <div
              key={msg.id}
              className={`border rounded-xl p-5 transition-all ${
                msg.isRead
                  ? "bg-white border-gray-200"
                  : "bg-blue-50 border-blue-200"
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                      msg.isRead ? "bg-gray-400" : "bg-purple-500"
                    }`}
                  >
                    {msg.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 flex items-center gap-2">
                      {msg.name}
                      {!msg.isRead && (
                        <span className="bg-blue-500 text-white px-1.5 py-0.5 rounded text-xs">
                          NEW
                        </span>
                      )}
                    </h3>
                    <p className="text-gray-500 text-sm">{msg.email}</p>
                  </div>
                </div>
                <p className="text-gray-400 text-xs whitespace-nowrap">
                  {new Date(msg.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>

              {msg.phone && (
                <p className="text-gray-600 text-sm mb-2">
                  <a
                    href={`tel:${msg.phone}`}
                    className="text-brand-green hover:underline"
                  >
                    {msg.phone}
                  </a>
                </p>
              )}

              <div className="bg-gray-50 rounded-lg p-4 mt-3">
                <p className="text-gray-700 text-sm whitespace-pre-wrap">
                  {msg.message}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {!msg.isRead && (
                  <button
                    onClick={() => markAsRead(msg.id)}
                    className="bg-brand-green hover:bg-brand-green-dark text-white px-4 py-2 rounded-lg text-sm font-medium transition-all"
                  >
                    Mark as Read
                  </button>
                )}
                {msg.phone && (
                  <a
                    href={`https://wa.me/${msg.phone.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-50 hover:bg-green-100 text-green-600 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                  >
                    WhatsApp
                  </a>
                )}
                <a
                  href={`mailto:${msg.email}`}
                  className="bg-blue-50 hover:bg-blue-100 text-blue-600 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                >
                  Email
                </a>
                {msg.phone && (
                  <a
                    href={`tel:${msg.phone}`}
                    className="bg-purple-50 hover:bg-purple-100 text-purple-600 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                  >
                    Call
                  </a>
                )}
                <button
                  onClick={() => handleDelete(msg.id)}
                  className="bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm font-medium transition-all ml-auto"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
