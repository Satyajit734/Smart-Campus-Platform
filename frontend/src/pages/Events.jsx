import React, { useEffect, useState } from "react";
import { api } from "../api";
import PageHeader from "../components/PageHeader";
import { field, glass, muted, page, primaryButton, softButton } from "../components/ui";

export default function Events({ role }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [venue, setVenue] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const normalizedRole = String(role || "").toLowerCase();
  const canCreate = normalizedRole === "admin" || normalizedRole === "faculty";

  // Load events.
  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await api("/events");
      setEvents(Array.isArray(data) ? data : data.events || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const resetForm = () => {
    setTitle(""); setDescription(""); setDate(""); setTime(""); setVenue(""); setEditingId(null);
  };

  // Create or update event.
  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setMessage("");
      const eventData = { title, description, date, time, venue };
      if (editingId) {
        await api(`/events/${editingId}`, { method: "PUT", body: JSON.stringify(eventData) });
        setMessage("Event updated successfully.");
      } else {
        await api("/events", { method: "POST", body: JSON.stringify(eventData) });
        setMessage("Event created successfully.");
      }
      resetForm();
      await fetchEvents();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleEdit = (event) => {
    setEditingId(event._id);
    setTitle(event.title);
    setDescription(event.description);
    setDate(new Date(event.date).toISOString().split("T")[0]);
    setTime(event.time);
    setVenue(event.venue);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Check ownership.
  const canEdit = (event) => {
    if (normalizedRole === "admin") return true;
    const user = JSON.parse(localStorage.getItem("campus_user") || "null");
    const creatorId = event.createdBy?._id || event.createdBy;
    return normalizedRole === "faculty" && creatorId && String(user?.id || user?._id) === String(creatorId);
  };

  return (
    <section className={page}>
      <PageHeader eyebrowText="CAMPUS LIFE" title="Events" description="Discover campus activities, schedules and upcoming experiences." role={role} count={`${events.length} Events`} />

      {/* Create event. */}
      {canCreate && (
        <div className={`${glass} mt-5 rounded-[26px] p-5 sm:p-6`}>
          <span className="text-[10px] font-bold tracking-[0.16em] text-cyan-600/70">{editingId ? "EDIT EVENT" : "CREATE EVENT"}</span>
          <h3 className="mt-1 text-xl font-bold text-slate-900">{editingId ? "Update Event" : "Post a New Event"}</h3>
          <form onSubmit={handleSubmit} className="mt-5 grid gap-3">
            <input type="text" placeholder="Event title" value={title} onChange={(e) => setTitle(e.target.value)} className={field} required />
            <textarea placeholder="Event description" value={description} onChange={(e) => setDescription(e.target.value)} required rows="4" className={`${field} resize-y`} />
            <div className="grid gap-3 sm:grid-cols-2">
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} required />
              <input type="text" placeholder="Time (e.g. 10:00 AM)" value={time} onChange={(e) => setTime(e.target.value)} className={field} required />
            </div>
            <input type="text" placeholder="Venue" value={venue} onChange={(e) => setVenue(e.target.value)} className={field} required />
            <div className="flex flex-wrap gap-2">
              <button className={primaryButton} type="submit">{editingId ? "Update Event" : "Create Event"}</button>
              {editingId && <button className={softButton} type="button" onClick={resetForm}>Cancel</button>}
            </div>
          </form>
          {message && <p className="mt-3 text-xs text-cyan-700/80">{message}</p>}
        </div>
      )}

      {/* Event list. */}
      <div className="mt-7"><span className="text-[10px] font-bold tracking-[0.16em] text-cyan-600/70">CAMPUS SCHEDULE</span><h2 className="mt-1 text-xl font-bold text-slate-900">All Events</h2></div>
      {loading && <p className="mt-4 text-sm text-slate-500">Loading events…</p>}
      {error && <p className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">{error}</p>}
      {!loading && !error && events.length === 0 && <div className={`${glass} mt-4 rounded-[26px] p-6`}><h3 className="text-lg font-bold text-slate-900">No events yet</h3><p className={`${muted} mt-1`}>Campus events will appear here.</p></div>}

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {events.map((event) => (
          <article key={event._id} className={`${glass} rounded-[26px] p-5 transition hover:-translate-y-0.5 hover:border-cyan-300/35`}>
            <div className="flex gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-cyan-300/35 bg-cyan-50 text-cyan-700">◷</div>
              <div className="min-w-0">
                <span className="text-[9px] font-bold tracking-[0.16em] text-cyan-600/60">CAMPUS EVENT</span>
                <h3 className="mt-1 text-lg font-bold text-slate-900">{event.title}</h3>
                <p className={`${muted} mt-2 text-xs`}>{event.description}</p>
                <div className="mt-4 space-y-1.5 text-xs text-slate-500"><p>📅 {new Date(event.date).toLocaleDateString()}</p><p>🕒 {event.time}</p><p>📍 {event.venue}</p></div>
                <p className="mt-3 text-[10px] text-slate-400">Posted by: {event.createdBy?.name || "Campus member"}</p>
                {canEdit(event) && <button className={`${softButton} mt-4`} type="button" onClick={() => handleEdit(event)}>Edit Event</button>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
