import React, { useEffect, useState } from "react";
import { api } from "../api";
import PageHeader from "../components/PageHeader";
import { glass, page, primaryButton, muted } from "../components/ui";

export default function Academic({ role }) {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const userRole = String(role || "").toLowerCase();
  const dashboardPath = { student: "/dashboard/student", faculty: "/dashboard/faculty", admin: "/dashboard/admin" }[userRole];

  // Load dashboard.
  useEffect(() => {
    const loadDashboard = async () => {
      if (!dashboardPath) {
        setError("Invalid user role.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");
        const data = await api(dashboardPath);
        setDashboard(data.dashboard);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [dashboardPath]);

  if (loading) {
    return <section className={page}><div className={`${glass} rounded-[26px] p-6 text-sm text-slate-500`}>Loading academic dashboard…</div></section>;
  }

  if (error) {
    return (
      <section className={page}>
        <PageHeader eyebrowText="ACADEMICS" title="Dashboard" description={error} role={role} />
        <button className={`${primaryButton} mt-5`} onClick={() => window.location.reload()}>Retry</button>
      </section>
    );
  }

  if (!dashboard) return null;

  const isAdmin = userRole === "admin";
  const stats = isAdmin
    ? [
        ["Total Users", dashboard.totalUsers, "♙"],
        ["Students", dashboard.totalStudents, "♧"],
        ["Faculty", dashboard.totalFaculty, "◇"],
        ["Total Posts", dashboard.totalPosts, "▤"],
        ["Total Comments", dashboard.totalComments, "◌"],
      ]
    : [
        ["Total Posts", dashboard.totalPosts, "▤"],
        ["Total Comments", dashboard.totalComments, "◇"],
        ["Total Likes", dashboard.totalLikes, "♥"],
      ];

  const recentPosts = dashboard.recentPosts || [];
  const recentUsers = dashboard.recentUsers || [];

  return (
    <section className={page}>
      <PageHeader eyebrowText="ACADEMICS" title="Dashboard" description="Your campus activity and academic workspace, connected to Campus Connect." role={role} />

      {/* Profile. */}
      {!isAdmin && dashboard.profile && (
        <div className={`${glass} mt-5 rounded-[26px] p-5 sm:p-6`}>
          <div className="flex items-start gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-cyan-300/35 bg-cyan-50 text-cyan-700">♙</div>
            <div className="min-w-0">
              <span className="text-[10px] font-bold tracking-[0.16em] text-cyan-600/70">MY PROFILE</span>
              <h3 className="mt-1 text-lg font-bold text-slate-900">{dashboard.profile.name}</h3>
              <p className={`${muted} mt-1`}>{dashboard.profile.email}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-[10px] text-slate-500">
                <span className="rounded-full border border-slate-200/70 bg-white/50 px-3 py-1.5">Role: {dashboard.profile.role}</span>
                {dashboard.profile.department && <span className="rounded-full border border-slate-200/70 bg-white/50 px-3 py-1.5">Department: {dashboard.profile.department}</span>}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Statistics. */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map(([title, value, icon]) => (
          <article key={title} className={`${glass} rounded-[24px] p-5 transition hover:-translate-y-0.5 hover:border-cyan-300/35`}>
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-2xl border border-cyan-300/35 bg-cyan-50 text-cyan-700">{icon}</span>
              <span className="text-[9px] font-bold tracking-[0.14em] text-slate-400">{title.toUpperCase()}</span>
            </div>
            <h3 className="mt-5 text-3xl font-extrabold text-slate-900">{value ?? 0}</h3>
            <p className="mt-1 text-xs text-slate-500">{title} overview</p>
          </article>
        ))}
      </div>

      {/* Recent users. */}
      {isAdmin && (
        <div className={`${glass} mt-5 rounded-[26px] p-5 sm:p-6`}>
          <span className="text-[10px] font-bold tracking-[0.16em] text-cyan-600/70">USER MANAGEMENT</span>
          <h3 className="mt-1 text-xl font-bold text-slate-900">Recent Users</h3>
          {recentUsers.length === 0 ? <p className={`${muted} mt-3`}>No recent users found.</p> : (
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {recentUsers.map((recentUser) => (
                <div key={recentUser._id} className="flex items-center gap-3 rounded-2xl border border-slate-200/70 bg-white/45 p-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full border border-cyan-300/35 bg-cyan-50 text-xs font-bold text-cyan-700">{recentUser.name?.slice(0, 1).toUpperCase() || "U"}</div>
                  <div className="min-w-0">
                    <b className="block truncate text-xs text-slate-700">{recentUser.name}</b>
                    <small className="block truncate text-[10px] text-slate-500">{recentUser.email}</small>
                    <small className="block text-[10px] text-cyan-600/60">{recentUser.role}</small>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Recent posts. */}
      <div className={`${glass} mt-5 rounded-[26px] p-5 sm:p-6`}>
        <span className="text-[10px] font-bold tracking-[0.16em] text-cyan-600/70">CAMPUS ACTIVITY</span>
        <h3 className="mt-1 text-xl font-bold text-slate-900">Recent Posts</h3>
        {recentPosts.length === 0 ? <p className={`${muted} mt-3`}>No recent posts available.</p> : (
          <div className="mt-4 space-y-3">
            {recentPosts.map((post) => (
              <article key={post._id} className="rounded-2xl border border-slate-200/70 bg-white/45 p-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-full border border-cyan-300/35 bg-cyan-50 text-xs font-bold text-cyan-700">{post.author?.name?.slice(0, 1).toUpperCase() || "C"}</div>
                  <div>
                    <b className="block text-xs text-slate-700">{post.author?.name || "Campus User"}</b>
                    <small className="block text-[10px] text-slate-400">{post.createdAt ? new Date(post.createdAt).toLocaleString() : ""}</small>
                  </div>
                </div>
                <h4 className="mt-4 text-sm font-bold text-slate-900">{post.title}</h4>
                <p className="mt-1 text-xs leading-6 text-slate-500">{post.content}</p>
                <div className="mt-3 text-[10px] text-cyan-600/70">♥ {post.likes?.length || 0}</div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
