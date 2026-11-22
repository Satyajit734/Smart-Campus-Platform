import React, { useState } from "react";
import { field, primaryButton, softButton, eyebrow } from "../components/ui";

const roles = [
  { name: "Admin", icon: "⌘", caption: "Campus control" },
  { name: "Professor", icon: "◇", caption: "Faculty workspace" },
  { name: "Student", icon: "○", caption: "Student workspace" },
];

export default function Login({ onLogin, onRegister }) {
  const [role, setRole] = useState("Student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Submit login.
  const submit = async (event) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }

    setBusy(true);
    try {
      await onLogin(email.trim(), password, role);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_15%_20%,rgba(125,211,252,0.28),transparent_30%),radial-gradient(circle_at_85%_10%,rgba(129,140,248,0.20),transparent_32%),radial-gradient(circle_at_50%_100%,rgba(56,189,248,0.16),transparent_35%),linear-gradient(135deg,#f8fbff_0%,#eef5fb_45%,#f7faff_100%)] text-slate-800">

      {/* Liquid background */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-cyan-300/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 top-10 h-[32rem] w-[32rem] rounded-full bg-blue-400/15 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-[-12rem] left-1/3 h-[30rem] w-[30rem] rounded-full bg-indigo-300/15 blur-[110px]" />

      {/* Navbar */}
      <div className="relative z-10 mx-auto flex h-16 w-[calc(100%-24px)] max-w-7xl items-center justify-between rounded-full border border-white/40 bg-[#102b4f]/75 px-4 text-white shadow-[0_20px_60px_rgba(15,35,65,0.18),inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_1px_rgba(15,35,65,0.12)] backdrop-blur-[28px] backdrop-saturate-150 sm:mt-4 sm:w-[calc(100%-32px)]">

        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />

        <div className="flex items-center gap-2.5">
          <div className="grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-white/15 text-xs font-extrabold text-cyan-100 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_8px_25px_rgba(0,0,0,0.12)] backdrop-blur-xl">
            SC
          </div>

          <div className="leading-tight">
            <strong className="block text-sm text-white">Smart Campus</strong>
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

        {/* Left section */}
        <div className="hidden max-w-xl lg:block">
          <span className={eyebrow}>SMART CAMPUS</span>

          <h1 className="mt-4 text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] text-slate-900 xl:text-6xl">
            Everything your campus needs, in one calm space.
          </h1>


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

        {/* Login glass */}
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
                <span className={eyebrow}>WELCOME BACK</span>
                <h2 className="mt-1 text-xl font-bold text-slate-900">
                  Choose your workspace
                </h2>
              </div>
            </div>

            {/* Roles */}
            <div className="mt-6 grid grid-cols-3 gap-2">
              {roles.map((item) => {
                const selected = role === item.name;

                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setRole(item.name)}
                    className={`group relative flex min-w-0 flex-col items-center overflow-hidden rounded-2xl border p-3 text-center backdrop-blur-2xl transition-all duration-300 ${
                      selected
                        ? "border-cyan-300/70 bg-cyan-100/35 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_10px_30px_rgba(6,182,212,0.10)]"
                        : "border-white/60 bg-white/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] hover:border-white/90 hover:bg-white/35 hover:shadow-[0_10px_30px_rgba(15,23,42,0.08)]"
                    }`}
                  >
                    <span className="pointer-events-none absolute inset-x-3 top-0 h-px bg-white/70" />

                    <span
                      className={`grid h-10 w-10 place-items-center rounded-xl border backdrop-blur-xl ${
                        selected
                          ? "border-cyan-200/70 bg-cyan-50/60 text-cyan-700"
                          : "border-white/60 bg-white/30 text-slate-500"
                      }`}
                    >
                      {item.icon}
                    </span>

                    <span className="mt-2 min-w-0">
                      <b className="block text-xs text-slate-800">
                        {item.name}
                      </b>

                      <small className="mt-0.5 block text-[10px] text-slate-500">
                        {item.caption}
                      </small>
                    </span>

                    <span className="mt-1 h-4 text-sm font-bold text-cyan-600">
                      {selected ? "✓" : ""}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Inputs */}
            <div className="mt-6 space-y-2">
              <label
                htmlFor="login-email"
                className="text-xs font-semibold text-slate-500"
              >
                Email address
              </label>

              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cyan-600/70">
                  ◌
                </span>

                <input
                  id="login-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  autoComplete="email"
                  placeholder="you@campus.edu"
                  className={`${field} pl-10 !border-white/60 !bg-white/25 !text-slate-800 !shadow-[inset_0_1px_2px_rgba(255,255,255,0.8),0_8px_25px_rgba(15,23,42,0.04)] !backdrop-blur-2xl placeholder:!text-slate-400 focus:!border-cyan-300/70 focus:!bg-white/40 focus:!ring-2 focus:!ring-cyan-200/30`}
                />
              </div>

              <label
                htmlFor="login-password"
                className="mt-4 block text-xs font-semibold text-slate-500"
              >
                Password
              </label>

              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cyan-600/70">
                  ⌁
                </span>

                <input
                  id="login-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className={`${field} pl-10 !border-white/60 !bg-white/25 !text-slate-800 !shadow-[inset_0_1px_2px_rgba(255,255,255,0.8),0_8px_25px_rgba(15,23,42,0.04)] !backdrop-blur-2xl placeholder:!text-slate-400 focus:!border-cyan-300/70 focus:!bg-white/40 focus:!ring-2 focus:!ring-cyan-200/30`}
                />
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="mt-4 rounded-2xl border border-rose-200/60 bg-rose-50/50 px-4 py-3 text-xs leading-5 text-rose-700 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] backdrop-blur-xl">
                {error}
              </div>
            )}

            {/* Login button */}
            <button
              className={`${primaryButton} mt-5 w-full !rounded-2xl !border !border-white/30 !bg-[#102b4f]/85 !shadow-[0_15px_35px_rgba(15,43,79,0.22),inset_0_1px_1px_rgba(255,255,255,0.25)] !backdrop-blur-2xl transition-all duration-300 hover:!bg-[#173b67] hover:!shadow-[0_18px_40px_rgba(15,43,79,0.28),inset_0_1px_1px_rgba(255,255,255,0.3)]`}
              type="submit"
              disabled={busy}
            >
              {busy ? "Signing in…" : `Continue as ${role}`}
              <span>→</span>
            </button>

            {/* Register button */}
            <button
              className={`${softButton} mt-3 w-full !rounded-2xl !border-white/60 !bg-white/25 !shadow-[inset_0_1px_1px_rgba(255,255,255,0.85),0_8px_25px_rgba(15,23,42,0.04)] !backdrop-blur-2xl transition-all duration-300 hover:!bg-white/40`}
              type="button"
              onClick={() => onRegister(role)}
            >
              Don&apos;t have an account?{" "}
              <b className="text-cyan-700">Create account</b>
            </button>

            {/* Footer */}
            <div className="mt-5 flex items-center gap-2 border-t border-white/50 pt-4 text-[10px] text-slate-500">
              <span className="text-cyan-600"></span>
             
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}