import React from "react";
import { glass, eyebrow, muted } from "./ui";

export default function PageHeader({ eyebrowText, title, description, role, count }) {
  return (
    <div className={`${glass} relative overflow-hidden rounded-[28px] p-6 sm:p-8`}>
      <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-cyan-100/35 blur-3xl" />
      <div className="absolute -bottom-24 right-24 h-48 w-48 rounded-full bg-blue-300/10 blur-3xl" />

      <div className="relative max-w-3xl">
        <span className={eyebrow}>{eyebrowText}</span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{title}</h1>
        <p className={`${muted} mt-3 max-w-2xl`}>{description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-full border border-cyan-300/35 bg-cyan-50 px-3 py-1.5 text-[10px] font-semibold text-cyan-700">✦ {role}</span>
          {count !== undefined && (
            <span className="rounded-full border border-slate-200/70 bg-white/60 px-3 py-1.5 text-[10px] font-semibold text-slate-500">● {count}</span>
          )}
          <span className="rounded-full border border-slate-200/70 bg-white/60 px-3 py-1.5 text-[10px] font-semibold text-slate-500">● Live workspace</span>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-8 right-8 hidden h-28 w-28 rounded-full border border-cyan-300/35 bg-cyan-400/[0.035] shadow-[inset_0_0_35px_rgba(34,211,238,0.06),0_0_50px_rgba(34,211,238,0.05)] md:block">
        <div className="absolute inset-5 rounded-full border border-blue-400/15 bg-gradient-to-br from-cyan-300/10 to-indigo-500/10" />
        <div className="absolute inset-9 rounded-full bg-cyan-300/10 blur-md" />
      </div>
    </div>
  );
}
