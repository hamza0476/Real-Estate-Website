"use client";

import { useState, useEffect } from "react";
import Logo from "@/components/Logo";

const MAX_CLIENT_ATTEMPTS = 5;
const LOCKOUT_DURATION = 30 * 60 * 1000; // 30 minutes

function getStoredAttempts(): { count: number; lockedUntil: number } {
  if (typeof window === "undefined") return { count: 0, lockedUntil: 0 };
  try {
    const raw = localStorage.getItem("ehn_admin_attempts");
    if (!raw) return { count: 0, lockedUntil: 0 };
    const data = JSON.parse(raw);
    if (Date.now() > data.lockedUntil) {
      localStorage.removeItem("ehn_admin_attempts");
      return { count: 0, lockedUntil: 0 };
    }
    return data;
  } catch {
    return { count: 0, lockedUntil: 0 };
  }
}

function storeAttempts(count: number, lockedUntil: number) {
  try {
    localStorage.setItem("ehn_admin_attempts", JSON.stringify({ count, lockedUntil }));
  } catch { /* storage not available */ }
}

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [lockTimeLeft, setLockTimeLeft] = useState(0);

  useEffect(() => {
    const { count, lockedUntil } = getStoredAttempts();
    if (count >= MAX_CLIENT_ATTEMPTS && Date.now() < lockedUntil) {
      setIsLocked(true);
      setLockTimeLeft(Math.ceil((lockedUntil - Date.now()) / 1000));
    }
  }, []);

  useEffect(() => {
    if (!isLocked) return;
    const interval = setInterval(() => {
      const { lockedUntil } = getStoredAttempts();
      const left = Math.max(0, Math.ceil((lockedUntil - Date.now()) / 1000));
      if (left <= 0) {
        setIsLocked(false);
        setLockTimeLeft(0);
        localStorage.removeItem("ehn_admin_attempts");
        clearInterval(interval);
      } else {
        setLockTimeLeft(left);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isLocked]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { count } = getStoredAttempts();
    if (count >= MAX_CLIENT_ATTEMPTS) {
      setIsLocked(true);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        const newCount = count + 1;
        const lockedUntil = newCount >= MAX_CLIENT_ATTEMPTS ? Date.now() + LOCKOUT_DURATION : 0;
        storeAttempts(newCount, lockedUntil);

        if (newCount >= MAX_CLIENT_ATTEMPTS) {
          setIsLocked(true);
          setError("Too many failed attempts. Locked for 30 minutes.");
        } else {
          setError(data.error || "Invalid email or password.");
        }
        setLoading(false);
        return;
      }

      // Success — clear attempts
      localStorage.removeItem("ehn_admin_attempts");
      window.location.href = "/admin";
    } catch {
      setError("An error occurred. Please try again.");
      setLoading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Logo size="large" />
          </div>
          <h1 className="text-xl font-bold text-gray-800">Admin Login</h1>
          <p className="text-gray-500 text-sm mt-1">Sign in to manage the website</p>
        </div>

        {isLocked ? (
          <div className="text-center py-6">
            <div className="text-4xl mb-3">🔒</div>
            <p className="text-red-600 font-semibold text-sm">Account Temporarily Locked</p>
            <p className="text-gray-500 text-xs mt-1">
              Too many failed attempts. Try again in {formatTime(lockTimeLeft)}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-brand-green outline-none text-sm"
                placeholder="you@example.com"
                autoComplete="username"
                disabled={loading}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-brand-green outline-none text-sm"
                placeholder="••••••••"
                autoComplete="current-password"
                disabled={loading}
              />
            </div>

            {error && (
              <div className="bg-red-50 text-red-700 text-sm px-4 py-2.5 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || isLocked}
              className="w-full bg-brand-green hover:bg-brand-green-dark text-white py-2.5 rounded-lg font-semibold text-sm transition-all disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
