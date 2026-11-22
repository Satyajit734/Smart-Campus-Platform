// Shared Tailwind classes.

export const glass =
  "border border-white/75 bg-white/55 shadow-[0_18px_55px_rgba(15,23,42,0.10),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl backdrop-saturate-150";

export const panel = `${glass} rounded-[26px]`;

export const field =
  "w-full rounded-2xl border border-slate-200/80 bg-white/65 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-400/70 focus:bg-white/85 focus:ring-2 focus:ring-cyan-400/20";

export const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-2xl border border-cyan-200/30 bg-slate-900/80 px-5 py-3 text-sm font-bold text-white shadow-[0_12px_30px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.20)] backdrop-blur-2xl transition hover:-translate-y-0.5 hover:border-cyan-200/60 hover:bg-[#102b4f]/90 hover:shadow-[0_14px_36px_rgba(8,145,178,0.20)] disabled:cursor-wait disabled:opacity-60";

export const softButton =
  "inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200/80 bg-white/55 px-4 py-2.5 text-xs font-semibold text-slate-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl transition hover:border-cyan-300/60 hover:bg-white/80 hover:text-cyan-700 disabled:cursor-not-allowed disabled:opacity-50";

export const dangerButton =
  "inline-flex items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-rose-50/80 px-4 py-2.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 disabled:opacity-50";

export const page = "mx-auto w-full max-w-7xl px-4 pb-14 pt-24 sm:px-6 lg:px-8";

export const eyebrow =
  "text-[10px] font-bold tracking-[0.2em] text-cyan-700/80";

export const muted = "text-sm leading-7 text-slate-500";
