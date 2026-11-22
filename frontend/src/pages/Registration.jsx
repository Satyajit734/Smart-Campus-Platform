import React, { useState } from "react";
import { api } from "../api";
import {
  glass,
  field,
  primaryButton,
  softButton,
  eyebrow,
} from "../components/ui";

export default function Registration({ role, onBack, onRegistered }) {
  const normalizedRole = String(role || "").toLowerCase();
  const isAdmin = normalizedRole === "admin";

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    secretKey: "",
  });

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Update fields.
  const update = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Create account.
  const submit = async (event) => {
    event.preventDefault();
    setError("");

    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();

    if (!name || !email || !form.password) {
      setError("Enter your name, email and password.");
      return;
    }

    if (isAdmin && !form.secretKey.trim()) {
      setError("Enter the admin secret key.");
      return;
    }

    if (isAdmin && form.password.length < 8) {
      setError("Admin password must be at least 8 characters.");
      return;
    }

    try {
      setBusy(true);

      await api(isAdmin ? "/auth/admin/register" : "/auth/register", {
        method: "POST",
        body: JSON.stringify(
          isAdmin
            ? {
                name,
                email,
                password: form.password,
                secretKey: form.secretKey,
              }
            : {
                name,
                email,
                password: form.password,
              }
        ),
      });

      onRegistered(email);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_12%_18%,rgba(125,211,252,0.30),transparent_28%),radial-gradient(circle_at_88%_12%,rgba(129,140,248,0.20),transparent_30%),radial-gradient(circle_at_50%_100%,rgba(56,189,248,0.16),transparent_35%),linear-gradient(135deg,#f8fbff_0%,#eef5fb_50%,#f8faff_100%)] text-slate-800">

      {/* Liquid background */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-cyan-300/20 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 -top-24 h-[34rem] w-[34rem] rounded-full bg-blue-400/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-12rem] left-1/3 h-[30rem] w-[30rem] rounded-full bg-indigo-300/15 blur-[110px]" />

      {/* Navy blue liquid glass navbar */}
      <div className="relative z-10 mx-auto flex h-16 w-[calc(100%-24px)] max-w-7xl items-center justify-between overflow-hidden rounded-full border border-white/30 bg-[#102b4f]/75 px-4 text-white shadow-[0_20px_60px_rgba(15,35,65,0.20),inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_1px_rgba(15,35,65,0.15)] backdrop-blur-[30px] backdrop-saturate-150 sm:mt-4 sm:w-[calc(100%-32px)]">

        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />

        <div className="flex items-center gap-2.5">
          <div className="grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-white/15 text-xs font-extrabold text-cyan-100 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_8px_25px_rgba(0,0,0,0.12)] backdrop-blur-xl">
            SC
          </div>

          <div className="leading-tight">
            <strong className="block text-sm text-white">
              Smart Campus
            </strong>

            <small className="block text-[10px] text-slate-300">
              Digital campus workspace
            </small>
          </div>
        </div>

        <div className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-[10px] font-semibold text-slate-200 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] backdrop-blur-xl sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,1)]" />
          Campus Portal
        </div>
      </div>

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_480px] lg:px-8 lg:py-14">

        {/* Left content */}
        <div className="hidden max-w-xl lg:block">
          <span className={eyebrow}>SMART CAMPUS</span>

          <h1 className="mt-4 text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] text-slate-900 xl:text-6xl">
            Create your campus account.
          </h1>

          <p className="mt-5 max-w-lg text-base leading-7 text-slate-500">
            Join the campus workspace with the same smooth glass interface
            across every screen.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {["✦ Academic", "◷ Events", "▱ Resources"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/70 bg-white/30 px-4 py-2 text-xs font-semibold text-slate-600 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_8px_25px_rgba(15,23,42,0.05)] backdrop-blur-2xl"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Registration glass */}
        <form
          onSubmit={submit}
          className="relative overflow-hidden rounded-[32px] border border-white/70 bg-white/30 p-6 text-slate-800 shadow-[0_30px_100px_rgba(15,23,42,0.14),inset_0_1px_1px_rgba(255,255,255,0.95),inset_0_-1px_1px_rgba(148,163,184,0.08)] backdrop-blur-[35px] backdrop-saturate-150 sm:p-8"
        >
          {/* Glass reflections */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-200/25 blur-[80px]" />
          <div className="pointer-events-none absolute -left-32 bottom-[-10rem] h-72 w-72 rounded-full bg-blue-300/20 blur-[80px]" />
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-white/90" />

          <div className="relative">

            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/70 bg-white/35 text-sm font-extrabold text-cyan-700 shadow-[inset_0_1px_2px_rgba(255,255,255,0.9),0_10px_30px_rgba(14,116,144,0.08)] backdrop-blur-2xl">
                SC
              </div>

              <div>
                <span className={eyebrow}>CREATE ACCOUNT</span>

                <h2 className="mt-1 text-xl font-bold text-slate-900">
                  {isAdmin
                    ? "Create admin account"
                    : "Create student account"}
                </h2>
              </div>
            </div>

            {/* Form fields */}
            <div className="mt-6 space-y-2">

              <label
                htmlFor="register-name"
                className="text-xs font-semibold text-slate-500"
              >
                Full name
              </label>

              <input
                id="register-name"
                name="name"
                value={form.name}
                onChange={update}
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                className={`${field} !border-white/60 !bg-white/25 !text-slate-800 !shadow-[inset_0_1px_2px_rgba(255,255,255,0.8),0_8px_25px_rgba(15,23,42,0.04)] !backdrop-blur-2xl placeholder:!text-slate-400 focus:!border-cyan-300/70 focus:!bg-white/40 focus:!ring-2 focus:!ring-cyan-200/30`}
                required
              />

              <label
                htmlFor="register-email"
                className="mt-4 block text-xs font-semibold text-slate-500"
              >
                Email address
              </label>

              <input
                id="register-email"
                name="email"
                value={form.email}
                onChange={update}
                type="email"
                autoComplete="email"
                placeholder="you@campus.edu"
                className={`${field} !border-white/60 !bg-white/25 !text-slate-800 !shadow-[inset_0_1px_2px_rgba(255,255,255,0.8),0_8px_25px_rgba(15,23,42,0.04)] !backdrop-blur-2xl placeholder:!text-slate-400 focus:!border-cyan-300/70 focus:!bg-white/40 focus:!ring-2 focus:!ring-cyan-200/30`}
                required
              />

              <label
                htmlFor="register-password"
                className="mt-4 block text-xs font-semibold text-slate-500"
              >
                Password
              </label>

              <input
                id="register-password"
                name="password"
                value={form.password}
                onChange={update}
                type="password"
                autoComplete="new-password"
                placeholder="Create a password"
                className={`${field} !border-white/60 !bg-white/25 !text-slate-800 !shadow-[inset_0_1px_2px_rgba(255,255,255,0.8),0_8px_25px_rgba(15,23,42,0.04)] !backdrop-blur-2xl placeholder:!text-slate-400 focus:!border-cyan-300/70 focus:!bg-white/40 focus:!ring-2 focus:!ring-cyan-200/30`}
                required
              />

              {isAdmin && (
                <>
                  <label
                    htmlFor="register-secret"
                    className="mt-4 block text-xs font-semibold text-slate-500"
                  >
                    Admin secret key
                  </label>

                  <input
                    id="register-secret"
                    name="secretKey"
                    value={form.secretKey}
                    onChange={update}
                    type="password"
                    placeholder="Enter admin secret key"
                    className={`${field} !border-white/60 !bg-white/25 !text-slate-800 !shadow-[inset_0_1px_2px_rgba(255,255,255,0.8),0_8px_25px_rgba(15,23,42,0.04)] !backdrop-blur-2xl placeholder:!text-slate-400 focus:!border-cyan-300/70 focus:!bg-white/40 focus:!ring-2 focus:!ring-cyan-200/30`}
                    required
                  />
                </>
              )}
            </div>

            {/* Error */}
            {error && (
              <div className="mt-4 rounded-2xl border border-rose-200/60 bg-rose-50/50 px-4 py-3 text-xs leading-5 text-rose-700 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] backdrop-blur-xl">
                {error}
              </div>
            )}

            {/* Create account */}
            <button
              className={`${primaryButton} mt-5 w-full !rounded-2xl !border !border-white/30 !bg-[#102b4f]/85 !shadow-[0_15px_35px_rgba(15,43,79,0.22),inset_0_1px_1px_rgba(255,255,255,0.25)] !backdrop-blur-2xl transition-all duration-300 hover:!bg-[#173b67] hover:!shadow-[0_18px_40px_rgba(15,43,79,0.28),inset_0_1px_1px_rgba(255,255,255,0.3)]`}
              type="submit"
              disabled={busy}
            >
              {busy ? "Creating account…" : "Create account"}
              <span>→</span>
            </button>

            {/* Back */}
            <button
              className={`${softButton} mt-3 w-full !rounded-2xl !border-white/60 !bg-white/25 !shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),0_8px_25px_rgba(15,23,42,0.04)] !backdrop-blur-2xl transition-all duration-300 hover:!bg-white/40`}
              type="button"
              onClick={onBack}
              disabled={busy}
            >
              ← Back to login
            </button>

            {/* Footer */}
            <div className="mt-5 flex items-center gap-2 border-t border-white/50 pt-4 text-[10px] text-slate-500">
              <span className="text-cyan-600">✦</span>
              Your account is created through the connected campus API.
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}