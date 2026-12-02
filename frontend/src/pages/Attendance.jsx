
import React, { useEffect, useState } from "react";
import { api } from "../api";

const getToday = () => {
  const today = new Date();

  return `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
};

export default function Attendance({ user }) {
  const isAdmin = user?.role === "admin";

  const [course, setCourse] = useState("BCA");
  const [semester, setSemester] = useState("6");
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState(getToday());

  const [department, setDepartment] = useState(
    user?.department || ""
  );
  const [departments, setDepartments] = useState([]);

  const [students, setStudents] = useState([]);
  const [statuses, setStatuses] = useState({});

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Faculty department comes from their profile.
  useEffect(() => {
    if (user?.role === "faculty") {
      setDepartment(user.department || "");
    }
  }, [user]);

  // Admin loads departments from registered users.
  useEffect(() => {
    if (!isAdmin) return;

    const loadDepartments = async () => {
      try {
        const data = await api("/auth/users");

        const users = Array.isArray(data.users)
          ? data.users
          : [];

        const uniqueDepartments = [
          ...new Set(
            users
              .map((item) => item.department?.trim())
              .filter(Boolean)
          ),
        ].sort();

        setDepartments(uniqueDepartments);
      } catch (error) {
        setMessage(
          error.message || "Failed to load departments."
        );
      }
    };

    loadDepartments();
  }, [isAdmin]);

  if (user?.role !== "faculty" && user?.role !== "admin") {
    return (
      <div className="mx-auto max-w-6xl px-4 pt-24 pb-8 sm:px-6">
        <div className="rounded-3xl border border-white/70 bg-white/80 p-8 text-center shadow-xl">
          <h1 className="text-2xl font-extrabold text-slate-800">
            Access Denied
          </h1>
          <p className="mt-2 text-slate-500">
            Only Faculty and Admin can mark attendance.
          </p>
        </div>
      </div>
    );
  }

  const loadStudents = async () => {
    try {
      setLoading(true);
      setMessage("");
      setStudents([]);
      setStatuses({});

      if (!department) {
        setMessage("Please select a department.");
        return;
      }

      const params = new URLSearchParams({
        department,
        course,
        semester,
      });

      const data = await api(
        `/attendance/students?${params.toString()}`
      );

      const studentList = Array.isArray(data.students)
        ? data.students
        : [];

      setStudents(studentList);

      const initialStatuses = {};

      studentList.forEach((student) => {
        initialStatuses[student._id] = "Absent";
      });

      setStatuses(initialStatuses);

      if (studentList.length === 0) {
        setMessage(
          "No students found for this department, course and semester."
        );
      }
    } catch (error) {
      setMessage(error.message || "Failed to load students.");
    } finally {
      setLoading(false);
    }
  };

  const changeStatus = (studentId, status) => {
    setStatuses((previous) => ({
      ...previous,
      [studentId]: status,
    }));
  };

  const presentCount = Object.values(statuses).filter(
    (status) => status === "Present"
  ).length;

  const absentCount = Object.values(statuses).filter(
    (status) => status === "Absent"
  ).length;

  const submitAttendance = async () => {
    if (!department) {
      setMessage("Please select a department.");
      return;
    }

    if (!students.length) {
      setMessage("Please load students first.");
      return;
    }

    if (!subject.trim()) {
      setMessage("Please enter the subject name.");
      return;
    }

    if (!date) {
      setMessage("Please select attendance date.");
      return;
    }

    try {
      setSaving(true);
      setMessage("");

      const records = students.map((student) => ({
        student: student._id,
        status: statuses[student._id] || "Absent",
      }));

      const result = await api("/attendance", {
        method: "POST",
        body: JSON.stringify({
          department,
          course,
          semester: Number(semester),
          subject: subject.trim(),
          date,
          records,
        }),
      });

      setMessage(
        result.message || "Attendance marked successfully!"
      );
    } catch (error) {
      setMessage(error.message || "Failed to submit attendance.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pt-24 pb-8 sm:px-6">
      <div className="mb-7">
        <p className="text-sm font-bold uppercase tracking-wider text-cyan-700">
          {isAdmin ? "Admin Workspace" : "Faculty Workspace"}
        </p>

        <h1 className="mt-2 text-3xl font-extrabold text-slate-800">
          Mark Attendance
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Select your class and mark student attendance.
        </p>
      </div>

      <div className="rounded-3xl border border-white/70 bg-white/75 p-5 shadow-xl shadow-slate-200/50 backdrop-blur-xl sm:p-7">
        <div className="grid gap-5 sm:grid-cols-2">
          {/* Department */}
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-600">
              Department
            </label>

            {isAdmin ? (
              <select
                value={department}
                onChange={(e) => {
                  setDepartment(e.target.value);
                  setStudents([]);
                  setStatuses({});
                  setMessage("");
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-cyan-500"
              >
                <option value="">Select Department</option>

                {departments.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            ) : (
              <input
                value={department}
                readOnly
                placeholder="Department not found"
                className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-slate-600 outline-none"
              />
            )}
          </div>

          {/* Course */}
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-600">
              Course
            </label>

            <input
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              placeholder="Enter course"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-cyan-500"
            />
          </div>

          {/* Semester */}
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-600">
              Semester
            </label>

            <input
              type="number"
              min="1"
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-cyan-500"
            />
          </div>

          {/* Subject */}
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-600">
              Subject
            </label>

            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Example: Java"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-cyan-500"
            />
          </div>

          {/* Date */}
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-600">
              Attendance Date
            </label>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={loadStudents}
          disabled={loading || !department || !course || !semester}
          className="mt-6 rounded-xl bg-[#102b4f] px-6 py-3 font-bold text-white transition hover:bg-[#1b416e] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Loading Students..." : "Load Students"}
        </button>
      </div>

      {message && (
        <div className="mt-5 rounded-xl border border-cyan-200 bg-cyan-50 px-4 py-3 text-sm font-medium text-cyan-800">
          {message}
        </div>
      )}

      {students.length > 0 && (
        <div className="mt-7 rounded-3xl border border-white/70 bg-white/80 p-5 shadow-xl shadow-slate-200/50 backdrop-blur-xl sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-slate-800">
                Student List
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Mark each student as Present or Absent.
              </p>
            </div>

            <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600">
              Total: {students.length}
            </span>
          </div>

          {/* Summary */}
          <div className="mb-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-emerald-50 p-4">
              <p className="text-sm text-emerald-700">Present</p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-700">
                {presentCount}
              </p>
            </div>

            <div className="rounded-2xl bg-rose-50 p-4">
              <p className="text-sm text-rose-700">Absent</p>
              <p className="mt-1 text-2xl font-extrabold text-rose-700">
                {absentCount}
              </p>
            </div>
          </div>

          {/* Students */}
          <div className="space-y-3">
            {students.map((student, index) => {
              const status = statuses[student._id] || "Absent";

              return (
                <div
                  key={student._id}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cyan-50 font-bold text-cyan-700">
                      {index + 1}
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-800">
                        {student.name}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {student.studentId || student.email || "Student"}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        changeStatus(student._id, "Present")
                      }
                      className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-bold transition sm:flex-none ${
                        status === "Present"
                          ? "bg-emerald-600 text-white"
                          : "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                      }`}
                    >
                      Present
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        changeStatus(student._id, "Absent")
                      }
                      className={`flex-1 rounded-xl px-4 py-2.5 text-sm font-bold transition sm:flex-none ${
                        status === "Absent"
                          ? "bg-rose-600 text-white"
                          : "border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                      }`}
                    >
                      Absent
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={submitAttendance}
            disabled={saving}
            className="mt-7 w-full rounded-xl bg-[#102b4f] px-6 py-4 font-bold text-white shadow-lg transition hover:bg-[#1b416e] disabled:opacity-50"
          >
            {saving ? "Submitting..." : "Submit Attendance"}
          </button>
        </div>
      )}
    </div>
  );
}
