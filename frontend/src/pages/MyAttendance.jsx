
import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function MyAttendance() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const loadAttendance = async () => {
    try {
      setLoading(true);
      setMessage("");

      const data = await api("/attendance/my");

      setAttendance(
        Array.isArray(data.attendance) ? data.attendance : []
      );
    } catch (error) {
      setMessage(error.message || "Failed to load attendance");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAttendance();
  }, []);

  
  const totalClasses = attendance.length;

  const presentClasses = attendance.filter(
    (item) => item.status === "Present"
  ).length;

  const absentClasses = attendance.filter(
    (item) => item.status === "Absent"
  ).length;

  const overallPercentage =
    totalClasses > 0
      ? Math.round((presentClasses / totalClasses) * 100)
      : 0;

  // Subject-wise Attendance
  const subjectData = Object.values(
    attendance.reduce((acc, item) => {
      const subject = item.subject || "Unknown Subject";

      if (!acc[subject]) {
        acc[subject] = {
          subject,
          total: 0,
          present: 0,
          absent: 0,
        };
      }

      acc[subject].total += 1;

      if (item.status === "Present") {
        acc[subject].present += 1;
      } else if (item.status === "Absent") {
        acc[subject].absent += 1;
      }

      return acc;
    }, {})
  ).map((item) => ({
    ...item,
    percentage:
      item.total > 0
        ? Math.round((item.present / item.total) * 100)
        : 0,
  }));

  const getProgressColor = (percentage) => {
    if (percentage >= 75) return "bg-emerald-500";
    if (percentage >= 50) return "bg-amber-500";
    return "bg-rose-500";
  };

  const getPercentageColor = (percentage) => {
    if (percentage >= 75) return "text-emerald-600";
    if (percentage >= 50) return "text-amber-600";
    return "text-rose-600";
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pt-24 pb-10 sm:px-6">

      <div className="mb-7">
        <h1 className="text-3xl font-extrabold text-slate-800">
          My Attendance
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Track your overall and subject-wise attendance.
        </p>
      </div>

     
      {loading && (
        <div className="rounded-3xl bg-white/80 p-8 text-center shadow-lg">
          <p className="font-semibold text-slate-600">
            Loading attendance...
          </p>
        </div>
      )}

     
      {!loading && message && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-700">
          {message}
        </div>
      )}

      {!loading && !message && (
        <div className="space-y-7">

         
          <section className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-xl shadow-slate-200/50 sm:p-8">

            <div className="mb-6">
              <h2 className="text-xl font-extrabold text-slate-800">
                Overall Attendance
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your attendance performance across all subjects.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 md:items-center">

             
              <div className="rounded-2xl bg-slate-50 p-6 text-center">
                <p className="text-sm font-semibold text-slate-500">
                  Attendance Percentage
                </p>

                <h3 className={`mt-3 text-5xl font-extrabold ${getPercentageColor(overallPercentage)}`}>
                  {overallPercentage}%
                </h3>

                <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${getProgressColor(overallPercentage)}`}
                    style={{ width: `${overallPercentage}%` }}
                  />
                </div>

                <p className="mt-3 text-xs text-slate-500">
                  {overallPercentage >= 75
                    ? "Good attendance!"
                    : "Try to improve your attendance."}
                </p>
              </div>

              {/* Statistics */}
              <div className="grid grid-cols-2 gap-4">

                <div className="rounded-2xl border border-slate-100 bg-white p-5">
                  <p className="text-sm font-semibold text-slate-500">
                    Total Classes
                  </p>
                  <h3 className="mt-2 text-3xl font-extrabold text-slate-800">
                    {totalClasses}
                  </h3>
                </div>

                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5">
                  <p className="text-sm font-semibold text-emerald-700">
                    Present
                  </p>
                  <h3 className="mt-2 text-3xl font-extrabold text-emerald-700">
                    {presentClasses}
                  </h3>
                </div>

                <div className="rounded-2xl border border-rose-100 bg-rose-50/70 p-5">
                  <p className="text-sm font-semibold text-rose-700">
                    Absent
                  </p>
                  <h3 className="mt-2 text-3xl font-extrabold text-rose-700">
                    {absentClasses}
                  </h3>
                </div>

                <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
                  <p className="text-sm font-semibold text-blue-700">
                    Subjects
                  </p>
                  <h3 className="mt-2 text-3xl font-extrabold text-blue-700">
                    {subjectData.length}
                  </h3>
                </div>

              </div>
            </div>
          </section>

        
          <section className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-xl shadow-slate-200/50 sm:p-8">

            <div className="mb-6">
              <h2 className="text-xl font-extrabold text-slate-800">
                Subject-wise Attendance
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Check your attendance percentage for each subject.
              </p>
            </div>

            {subjectData.length === 0 ? (
              <div className="py-12 text-center">
                <p className="font-semibold text-slate-600">
                  No attendance records found.
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  Your attendance will appear here once marked by faculty.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2">

                {subjectData.map((item) => (
                  <div
                    key={item.subject}
                    className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >

                    <div className="mb-4 flex items-center justify-between gap-3">
                      <h3 className="text-lg font-extrabold text-slate-800">
                        {item.subject}
                      </h3>

                      <span className={`text-2xl font-extrabold ${getPercentageColor(item.percentage)}`}>
                        {item.percentage}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${getProgressColor(item.percentage)}`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>

                  
                    <div className="mt-5 grid grid-cols-3 gap-2 text-center">

                      <div className="rounded-xl bg-slate-50 p-3">
                        <p className="text-xs font-semibold text-slate-500">
                          Total
                        </p>
                        <p className="mt-1 text-lg font-extrabold text-slate-800">
                          {item.total}
                        </p>
                      </div>

                      <div className="rounded-xl bg-emerald-50 p-3">
                        <p className="text-xs font-semibold text-emerald-700">
                          Present
                        </p>
                        <p className="mt-1 text-lg font-extrabold text-emerald-700">
                          {item.present}
                        </p>
                      </div>

                      <div className="rounded-xl bg-rose-50 p-3">
                        <p className="text-xs font-semibold text-rose-700">
                          Absent
                        </p>
                        <p className="mt-1 text-lg font-extrabold text-rose-700">
                          {item.absent}
                        </p>
                      </div>

                    </div>
                  </div>
                ))}

              </div>
            )}

          </section>

          
          <div className="flex justify-end">
            <button
              type="button"
              onClick={loadAttendance}
              disabled={loading}
              className="rounded-xl bg-[#102b4f] px-6 py-3 font-bold text-white transition hover:bg-[#1b416e] disabled:opacity-50"
            >
              Refresh Attendance
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
