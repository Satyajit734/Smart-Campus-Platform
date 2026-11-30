
import React from "react";

const baseItems = [
  ["Academic", "◇"],
  ["Posts", "✦"],
  ["Events", "◷"],
  ["Resources", "▱"],
];

export default function Sidebar({
  role,
  open,
  activePage,
  onSelect,
  onLogout,
  onClose,
}) {
  const items = [...baseItems];


  if (role === "faculty" || role === "admin") {
    items.push(["Attendance", "✓"]);
  }

 
  if (role === "student") {
    items.push(["My Attendance", "✓"]);
  }


  if (role === "admin") {
    items.push(
      ["Manage Accounts", "◎"],
      ["Faculty Management", "⌘"]
    );
  }

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-[55] bg-slate-950/25 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed left-3 top-3 z-[60] flex h-[calc(100vh-24px)] w-[310px] flex-col rounded-[30px] border border-white/20 bg-[#102b4f]/80 p-4 text-white shadow-[0_25px_80px_rgba(15,35,65,0.26),inset_0_1px_0_rgba(255,255,255,0.20)] backdrop-blur-2xl backdrop-saturate-150 transition duration-300 sm:left-5 sm:top-5 sm:h-[calc(100vh-40px)] ${
          open ? "translate-x-0" : "-translate-x-[120%]"
        }`}
      >
        {/* Heading */}
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <div className="grid h-11 w-11 place-items-center rounded-2xl border border-cyan-300/35 bg-cyan-300/10 text-xs font-extrabold text-cyan-100 shadow-[inset_0_1px_14px_rgba(34,211,238,0.10)]">
            SC
          </div>

          <div className="min-w-0 flex-1">
            <b className="block text-sm text-white">Campus menu</b>
            <small className="block text-[11px] text-slate-400">
              Move between spaces
            </small>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.08] text-xl text-slate-300 backdrop-blur-xl transition hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-white"
          >
            ×
          </button>
        </div>

        {/* Navigation */}
        <div className="mt-5 space-y-2 overflow-y-auto">
          {items.map(([name, icon]) => {
            const active = activePage === name;

            return (
              <button
                key={name}
                type="button"
                onClick={() => onSelect(name)}
                className={`group flex w-full items-center gap-3 rounded-2xl border px-3.5 py-3.5 text-left transition-all duration-200 ${
                  active
                    ? "border-cyan-300/40 bg-cyan-300/15 text-white shadow-[inset_0_1px_20px_rgba(34,211,238,0.10),0_8px_25px_rgba(8,145,178,0.10)]"
                    : "border-transparent text-slate-200 hover:border-white/10 hover:bg-white/[0.09] hover:text-white"
                }`}
              >
                <span
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-base ${
                    active
                      ? "border border-cyan-300/30 bg-cyan-300/15 text-cyan-100"
                      : "border border-white/10 bg-white/[0.07] text-slate-300 group-hover:text-cyan-200"
                  }`}
                >
                  {icon}
                </span>

                <span
                  className={`flex-1 text-[14px] font-bold tracking-wide ${
                    active ? "text-white" : "text-slate-200"
                  }`}
                >
                  {name}
                </span>

                <span className="text-base font-bold text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-cyan-200">
                  ›
                </span>
              </button>
            );
          })}
        </div>

        {/* Logout */}
        <div className="mt-auto space-y-3 pt-4">
          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-3.5 py-3.5 text-left text-sm font-bold text-slate-200 backdrop-blur-xl transition hover:border-rose-300/30 hover:bg-rose-400/10 hover:text-rose-100"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.06] text-base">
              ↪
            </span>

            <span className="flex-1">Logout</span>

            <span className="text-base font-bold">›</span>
          </button>
        </div>
      </aside>
    </>
  );
}
