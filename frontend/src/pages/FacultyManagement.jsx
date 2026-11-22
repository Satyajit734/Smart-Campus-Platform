import React, { useEffect, useState } from "react";
import { api } from "../api";
import PageHeader from "../components/PageHeader";
import { field, glass, page, primaryButton } from "../components/ui";

const emptyForm = { name: "", email: "", password: "", department: "", facultyId: "", designation: "" };

export default function FacultyManagement({ role }) {
  const [faculty, setFaculty] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyForm);

  // Load faculty.
  const load = async () => {
    try {
      setError("");
      const data = await api("/auth/faculties");
      setFaculty(data.faculties || []);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Register faculty.
  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      await api("/auth/admin/register-faculty", { method: "POST", body: JSON.stringify(form) });
      setForm(emptyForm);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  return (
    <section className={page}>
      <PageHeader eyebrowText="FACULTY" title="Faculty Management" description="Register faculty and view the faculty accounts available to the campus." role={role} count={`${faculty.length} Faculty`} />

      {error && <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">{error}</div>}

      <form className={`${glass} mt-5 rounded-[26px] p-5 sm:p-6`} onSubmit={submit}>
        <span className="text-[10px] font-bold tracking-[0.16em] text-cyan-600/70">ADD FACULTY</span>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <input required value={form.name} onChange={update("name")} placeholder="Full name" className={field} />
          <input required type="email" value={form.email} onChange={update("email")} placeholder="Email" className={field} />
          <input required type="password" minLength="8" value={form.password} onChange={update("password")} placeholder="Password (8+ characters)" className={field} />
          <input required value={form.department} onChange={update("department")} placeholder="Department" className={field} />
          <input required value={form.facultyId} onChange={update("facultyId")} placeholder="Faculty ID" className={field} />
          <input required value={form.designation} onChange={update("designation")} placeholder="Designation" className={field} />
        </div>
        <button className={`${primaryButton} mt-4`} type="submit">Register Faculty <span>→</span></button>
      </form>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {faculty.map((item) => (
          <article key={item._id} className={`${glass} rounded-[26px] p-5`}>
            <div className="flex gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-cyan-300/35 bg-cyan-50 text-cyan-700">◇</div>
              <div className="min-w-0"><span className="text-[9px] font-bold tracking-[0.16em] text-cyan-600/60">FACULTY</span><h3 className="mt-1 text-lg font-bold text-slate-900">{item.name}</h3><p className="mt-1 text-xs text-slate-500">{item.designation || "Faculty"} · {item.department || "Department not set"}</p><small className="mt-2 block text-[10px] text-slate-400">{item.email}</small></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
