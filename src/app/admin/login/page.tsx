"use client";

import { ThemeToggle } from "@/components/Theme";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  RiEyeLine,
  RiEyeOffLine,
  RiLoader4Line,
  RiLockLine,
  RiShieldCheckLine,
} from "@remixicon/react";
import { BrandMark } from "@/components/BrandMark";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password: password.trim() }),
      });
      const json = await res.json();
      if (!res.ok) setError(json.error || "Invalid credentials");
      else {
        router.replace("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper p-4">
      <div className="surface-card w-full max-w-md p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <BrandMark />
          <ThemeToggle />
        </div>

        <div className="mt-7 text-center">
          <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent">
            <RiShieldCheckLine className="h-4 w-4" />
            JWT secured admin portal
          </span>
          <h1 className="mt-3 text-2xl font-bold text-ink">Authorised sign in</h1>
          <p className="mt-1.5 text-[14px] text-ink-2">
            Enter your administrator email and password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <label className="block text-[13px] font-semibold text-ink">
            Admin email
            <input
              type="email"
              name="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="parasproducts@parasproduct.com"
              className="field-input mt-1.5 !px-3.5 text-[13.5px] sm:text-[14px]"
            />
          </label>

          <div className="block text-[13px] font-semibold text-ink">
            <label htmlFor="admin-password">Password</label>
            <div className="relative mt-1.5">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                name="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="field-input !px-3.5 !pr-11 text-[13.5px] sm:text-[14px]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-muted transition-colors hover:text-ink"
              >
                {showPassword ? (
                  <RiEyeOffLine className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <RiEyeLine className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-danger-bg px-3.5 py-2.5 text-[13px] text-danger">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading} className="btn-primary mt-2 w-full gap-2 px-5 text-[14px]">
            {loading ? <RiLoader4Line className="h-4 w-4 animate-spin" /> : <RiLockLine className="h-4 w-4" />}
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
}
