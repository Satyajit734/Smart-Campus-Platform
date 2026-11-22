import React, { useState } from "react";

export default function Navbar({ role, user, onMenu, onNavigate }) {
  const [query, setQuery] = useState("");

  const submitSearch = (event) => {
    event.preventDefault();
    if (query.trim()) onNavigate("Posts");
  };

  return (
    <header className="fixed left-1/2 top-3 z-50 flex h-[68px] w-[calc(100%-24px)] max-w-7xl -translate-x-1/2 items-center gap-2 rounded-full border border-white/25 bg-[#102b4f]/80 px-2 text-white shadow-[0_20px_60px_rgba(15,35,65,0.22),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-2xl backdrop-saturate-150 sm:top-4 sm:w-[calc(100%-32px)] sm:px-3">

      {/* Menu and brand */}
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={onMenu}
          aria-label="Open navigation"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-lg font-bold text-cyan-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-xl transition hover:border-cyan-300/60 hover:bg-cyan-300/15 hover:text-white"
        >
          <span className="tracking-[3px]">•••</span>
        </button>

        <div className="hidden items-center gap-2 sm:flex">
          <div className="grid h-10 w-10 place-items-center rounded-full border border-cyan-300/40 bg-cyan-300/10 text-xs font-extrabold text-cyan-100 shadow-[inset_0_1px_14px_rgba(34,211,238,0.15)]">
            SC
          </div>

          <div className="leading-tight">
            <strong className="block text-sm font-bold text-white">
              Smart Campus
            </strong>

            <small className="block text-[10px] font-semibold text-slate-200">
              {role} workspace
            </small>
          </div>
        </div>
      </div>

      {/* Search */}
      <form
        onSubmit={submitSearch}
        className="mx-auto flex h-11 min-w-0 max-w-xl flex-1 items-center gap-2 rounded-full border border-white/15 bg-white/[0.09] px-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-xl transition focus-within:border-cyan-300/50 focus-within:bg-white/[0.13]"
      >
        <span className="text-lg font-bold text-cyan-200">⌕</span>

        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search posts"
          aria-label="Search posts"
          className="min-w-0 flex-1 bg-transparent text-xs font-semibold text-white outline-none placeholder:font-semibold placeholder:text-slate-300"
        />

        <span className="hidden font-bold text-slate-300 sm:block">↵</span>
      </form>

      {/* Quick navigation */}
      <nav className="hidden rounded-full border border-white/15 bg-white/[0.07] p-1 backdrop-blur-xl lg:flex">
        {["Posts", "Academic", "Events"].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onNavigate(item)}
            className="rounded-full px-4 py-2 text-[11px] font-extrabold tracking-wide text-white/90 transition-all duration-200 hover:bg-white/15 hover:text-cyan-100 hover:shadow-[inset_0_1px_8px_rgba(255,255,255,0.10)] active:bg-cyan-300/15"
          >
            {item}
          </button>
        ))}
      </nav>

      {/* Profile */}
      <div className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/[0.09] px-2 py-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-xl sm:flex">
        <div className="grid h-8 w-8 place-items-center rounded-full border border-cyan-300/40 bg-cyan-300/10 text-xs font-extrabold text-cyan-100">
          {user?.name?.slice(0, 1).toUpperCase() || role.slice(0, 1)}
        </div>

        <span className="max-w-28 truncate pr-1 text-[11px] font-bold text-white">
          {user?.name || role}
        </span>
      </div>
    </header>
  );
}