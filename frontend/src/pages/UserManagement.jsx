import React, { useEffect, useState } from "react";
import { api } from "../api";
import PageHeader from "../components/PageHeader";
import { dangerButton, field, glass, page, softButton } from "../components/ui";

export default function UserManagement({ role }) {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const normalizedRole = String(role || "").toLowerCase();
  const isAdmin = normalizedRole === "admin";

  // Load users.
  const load = async () => {
    try {
      setError("");
      const data = await api("/auth/users");
      setUsers(data.users || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Change role.
  const changeRole = async (id, nextRole) => {
    try {
      setBusy(true); setError("");
      await api(`/auth/users/${id}/role`, { method: "PUT", body: JSON.stringify({ role: nextRole }) });
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  // Toggle status.
  const toggle = async (user) => {
    try {
      setBusy(true); setError("");
      await api(`/auth/users/${user._id}/details`, { method: "PUT", body: JSON.stringify({ isActive: !user.isActive }) });
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  // Delete user.
  const remove = async (user) => {
    if (!window.confirm(`Are you sure you want to delete ${user.name}?`)) return;
    try {
      setBusy(true); setError("");
      await api(`/auth/users/${user._id}`, { method: "DELETE" });
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (!isAdmin) {
    return <section className={page}><div className={`${glass} rounded-[26px] p-6`}><h3 className="text-lg font-bold text-slate-900">Access Denied</h3><p className="mt-1 text-sm text-slate-500">Only administrators can manage accounts.</p></div></section>;
  }

  return (
    <section className={page}>
      <PageHeader eyebrowText="ADMINISTRATION" title="Manage Accounts" description="Manage student, faculty and administrator accounts." role={role} count={`${users.length} Accounts`} />
      {error && <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">{error}</div>}

      <div className={`${glass} mt-5 overflow-hidden rounded-[26px]`}>
        <div className="flex items-center justify-between gap-3 border-b border-slate-200/70 px-5 py-4 sm:px-6"><b className="text-sm text-slate-900">All Accounts</b><span className="text-[10px] text-slate-400">{users.length} users</span></div>
        <div className="overflow-x-auto">
          {loading ? <p className="p-6 text-sm text-slate-500">Loading accounts…</p> : users.length === 0 ? <p className="p-6 text-sm text-slate-500">No user accounts found.</p> : (
            <table className="min-w-[760px] w-full border-collapse">
              <thead><tr className="border-b border-slate-200/70 text-left text-[9px] uppercase tracking-[0.14em] text-slate-400"><th className="px-5 py-3">Name</th><th className="px-5 py-3">Email</th><th className="px-5 py-3">Role</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Action</th></tr></thead>
              <tbody>
                {users.map((item) => (
                  <tr key={item._id} className="border-b border-slate-200/60 text-xs text-slate-500 last:border-0">
                    <td className="px-5 py-4 font-semibold text-slate-700">{item.name}</td>
                    <td className="px-5 py-4">{item.email}</td>
                    <td className="px-5 py-4"><select disabled={busy} value={item.role} onChange={(e) => changeRole(item._id, e.target.value)} className={`${field} w-32 px-3 py-2 text-xs`}><option value="student">Student</option><option value="faculty">Faculty</option><option value="admin">Admin</option></select></td>
                    <td className="px-5 py-4"><button className={`${softButton} ${item.isActive ? "text-cyan-700" : "text-rose-700"}`} type="button" disabled={busy} onClick={() => toggle(item)}>{item.isActive ? "Active" : "Inactive"}</button></td>
                    <td className="px-5 py-4"><button className={dangerButton} type="button" disabled={busy} onClick={() => remove(item)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
}
