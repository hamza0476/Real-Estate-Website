"use client";

import { useState } from "react";

type Message = {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
};

type MessagesPanelProps = {
  messages: Message[];
};

export default function MessagesPanel({ messages }: MessagesPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMessages = messages.filter(m =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.message.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Messages</h2>
          <p className="text-gray-500 text-sm">Contact form submissions from your website</p>
        </div>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by name, email, or message..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-green outline-none text-sm"
        />
      </div>

      <div className="space-y-4">
        {filteredMessages.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <div className="text-4xl mb-2">📭</div>
            <p>No messages yet</p>
          </div>
        ) : (
          filteredMessages.map((msg) => (
            <div key={msg.id} className="bg-white border border-gray-200 rounded-xl p-5">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white bg-purple-500">
                    {msg.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{msg.name}</h3>
                    <p className="text-gray-500 text-sm">{msg.email}</p>
                  </div>
                </div>
                <p className="text-gray-400 text-xs">
                  {new Date(msg.createdAt).toLocaleDateString("en-US", {
                    year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
                  })}
                </p>
              </div>

              {msg.phone && (
                <p className="text-gray-600 text-sm mb-2">
                  <a href={`tel:${msg.phone}`} className="text-brand-green hover:underline">{msg.phone}</a>
                </p>
              )}

              <div className="bg-gray-50 rounded-lg p-4 mt-3">
                <p className="text-gray-700 text-sm whitespace-pre-wrap">{msg.message}</p>
              </div>

              <div className="flex gap-2 mt-4">
                <a
                  href={`https://wa.me/${msg.phone?.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-50 hover:bg-green-100 text-green-600 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                >
                  WhatsApp
                </a>
                <a
                  href={`mailto:${msg.email}`}
                  className="bg-blue-50 hover:bg-blue-100 text-blue-600 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                >
                  Email
                </a>
                <a
                  href={`tel:${msg.phone}`}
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
