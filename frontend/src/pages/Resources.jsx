import React, { useEffect, useState } from "react";
import { api } from "../api";
import PageHeader from "../components/PageHeader";
import { dangerButton, field, glass, muted, page, primaryButton } from "../components/ui";

export default function Resources({ role }) {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [formData, setFormData] = useState({ title: "", description: "", category: "Notes", subject: "", fileUrl: "", fileName: "" });

  const normalizedRole = String(role || "").toLowerCase();
  const canUpload = normalizedRole === "faculty" || normalizedRole === "admin";

  // Load resources.
  const fetchResources = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await api("/resources");
      setResources(data.resources || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Add resource.
  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setError(""); setMessage("");
      await api("/resources", { method: "POST", body: JSON.stringify(formData) });
      setMessage("Resource added successfully.");
      setFormData({ title: "", description: "", category: "Notes", subject: "", fileUrl: "", fileName: "" });
      await fetchResources();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this resource?")) return;
    try {
      setError(""); setMessage("");
      await api(`/resources/${id}`, { method: "DELETE" });
      setMessage("Resource deleted successfully.");
      await fetchResources();
    } catch (err) {
      setError(err.message);
    }
  };

  // Check delete permission.
  const canDelete = (resource) => {
    if (normalizedRole === "admin") return true;
    const currentUser = JSON.parse(localStorage.getItem("campus_user") || "null");
    const ownerId = resource.uploadedBy?._id || resource.uploadedBy;
    return normalizedRole === "faculty" && String(ownerId) === String(currentUser?.id || currentUser?._id);
  };

  return (
    <section className={page}>
      <PageHeader eyebrowText="LEARNING" title="Resources" description="Explore study materials, documents and useful learning resources." role={role} count={`${resources.length} Resources`} />

      {error && <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">{error}</div>}
      {message && <div className="mt-4 rounded-2xl border border-cyan-300/35 bg-cyan-50 px-4 py-3 text-xs text-cyan-700">{message}</div>}

      {/* Upload form. */}
      {canUpload && (
        <article className={`${glass} mt-5 rounded-[26px] p-5 sm:p-6`}>
          <span className="text-[10px] font-bold tracking-[0.16em] text-cyan-600/70">FACULTY / ADMIN</span>
          <h3 className="mt-1 text-xl font-bold text-slate-900">Add Learning Resource</h3>
          <form onSubmit={handleSubmit} className="mt-5 grid gap-3">
            <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Resource title" className={field} required />
            <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" className={`${field} resize-y`} />
            <div className="grid gap-3 sm:grid-cols-2"><input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject name" className={field} required /><select name="category" value={formData.category} onChange={handleChange} className={field} required><option value="Notes">Notes</option><option value="E-books">E-books</option><option value="Previous Year Questions">Previous Year Questions</option><option value="Tutorials">Tutorials</option><option value="Other">Other</option></select></div>
            <div className="grid gap-3 sm:grid-cols-2"><input type="text" name="fileName" value={formData.fileName} onChange={handleChange} placeholder="File name (example: java-notes.pdf)" className={field} required /><input type="url" name="fileUrl" value={formData.fileUrl} onChange={handleChange} placeholder="PDF / Document URL" className={field} required /></div>
            <button className={primaryButton} type="submit">+ Add Resource</button>
          </form>
        </article>
      )}

      {/* Resource list. */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {loading ? (
          <article className={`${glass} rounded-[26px] p-6 text-sm text-slate-500`}>Loading resources…</article>
        ) : resources.length === 0 ? (
          <article className={`${glass} rounded-[26px] p-6`}><div className="flex gap-4"><div className="grid h-11 w-11 place-items-center rounded-2xl border border-cyan-300/35 bg-cyan-50 text-cyan-700">▱</div><div><span className="text-[10px] font-bold tracking-[0.16em] text-cyan-600/70">EMPTY LIBRARY</span><h3 className="mt-1 text-lg font-bold text-slate-900">No resources available</h3><p className={`${muted} mt-1 text-xs`}>Learning materials will appear here when added.</p></div></div></article>
        ) : (
          resources.map((resource) => (
            <article key={resource._id} className={`${glass} rounded-[26px] p-5 transition hover:-translate-y-0.5 hover:border-cyan-300/35`}>
              <div className="flex gap-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-cyan-300/35 bg-cyan-50 text-cyan-700">▱</div>
                <div className="min-w-0 flex-1">
                  <span className="text-[9px] font-bold tracking-[0.16em] text-cyan-600/60">{resource.category}</span>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">{resource.title}</h3>
                  <p className={`${muted} mt-2 text-xs`}>{resource.description || "No description provided."}</p>
                  <div className="mt-4 space-y-1.5 text-[11px] text-slate-500"><p><strong className="text-slate-400">Subject:</strong> {resource.subject}</p><p><strong className="text-slate-400">File:</strong> {resource.fileName}</p><p><strong className="text-slate-400">Uploaded by:</strong> {resource.uploadedBy?.name || "Unknown"}</p></div>
                  <div className="mt-4 flex flex-wrap gap-2"><a href={resource.fileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-2xl border border-cyan-300/35 bg-cyan-50 px-4 py-2.5 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-100">View / Download ↗</a>{canDelete(resource) && <button className={dangerButton} type="button" onClick={() => handleDelete(resource._id)}>Delete</button>}</div>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
