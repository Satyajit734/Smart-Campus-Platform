import React, { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Registration from "./pages/Registration";
import Posts from "./pages/Posts";
import Academic from "./pages/Academic";
import Events from "./pages/Events";
import Resources from "./pages/Resources";
import UserManagement from "./pages/UserManagement";
import FacultyManagement from "./pages/FacultyManagement";
import { api, clearSession, getSavedUser, saveSession } from "./api";
import Attendance from "./pages/Attendance";
import MyAttendance from "./pages/MyAttendance";

const pageMap = {
  Posts,
  Academic,
  Events,
  Resources,
  Attendance,
  "My Attendance": MyAttendance,
  "Manage Accounts": UserManagement,
  "Faculty Management": FacultyManagement,
  
};

const roleLabel = (role = "") => {
  if (role === "faculty") return "Professor";
  return role ? role.charAt(0).toUpperCase() + role.slice(1) : "User";
};

export default function App() {
  const [user, setUser] = useState(getSavedUser);
  const [page, setPage] = useState("Posts");
  const [registerRole, setRegisterRole] = useState("Student");
  const [showRegister, setShowRegister] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem("campus_token")));

 
  useEffect(() => {
    if (!localStorage.getItem("campus_token")) return;

    api("/auth/profile")
      .then((data) => {
        setUser(data.user);
        localStorage.setItem("campus_user", JSON.stringify(data.user));
      })
      .catch(() => {
        clearSession();
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  // Login.
  const login = async (email, password, selectedRole) => {
    const data = await api("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    const expectedRole = selectedRole === "Professor" ? "faculty" : selectedRole.toLowerCase();

    if (data.user.role !== expectedRole) {
      throw new Error(
        `This account is a ${roleLabel(data.user.role)} account. Select the correct workspace.`
      );
    }

    saveSession(data.token, data.user);
    setUser(data.user);
    setPage("Posts");
  };

  // Logout.
  const logout = () => {
    clearSession();
    setUser(null);
    setMenuOpen(false);
    setShowRegister(false);
  };

  // Registration.
  const openRegister = (selectedRole) => {
    setRegisterRole(selectedRole);
    setShowRegister(true);
  };

  const registrationDone = () => {
    setShowRegister(false);
    setPage("Posts");
  };

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center overflow-hidden bg-[radial-gradient(circle_at_12%_18%,rgba(207,250,254,0.85),transparent_28%),radial-gradient(circle_at_88%_12%,rgba(219,234,254,0.85),transparent_30%),linear-gradient(135deg,#fbfdff_0%,#f2f8fc_52%,#f8faff_100%)] text-slate-800">
        <div className="absolute h-80 w-80 rounded-full bg-cyan-100/45 blur-3xl" />
        <div className={`${panelClass} relative px-6 py-5 text-sm text-slate-400`}>Checking your campus session…</div>
      </div>
    );
  }

  if (!user) {
    return showRegister ? (
      <Registration role={registerRole} onBack={() => setShowRegister(false)} onRegistered={registrationDone} />
    ) : (
      <Login onLogin={login} onRegister={openRegister} />
    );
  }

  const Page = pageMap[page] || Posts;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_15%_10%,rgba(207,250,254,0.75),transparent_30%),radial-gradient(circle_at_90%_15%,rgba(219,234,254,0.78),transparent_32%),linear-gradient(135deg,#f8fbff_0%,#f1f7fc_48%,#f7f9ff_100%)] text-slate-800 selection:bg-cyan-400/20">
      {/* Ambient light. */}
      <div className="pointer-events-none fixed -left-40 top-20 z-0 h-96 w-96 rounded-full bg-cyan-100/45 blur-3xl" />
      <div className="pointer-events-none fixed -right-40 top-0 z-0 h-[34rem] w-[34rem] rounded-full bg-blue-300/10 blur-3xl" />
      <div className="pointer-events-none fixed bottom-0 left-1/3 z-0 h-80 w-80 rounded-full bg-indigo-300/10 blur-3xl" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.035),transparent_34%)]" />

      <Navbar role={roleLabel(user.role)} user={user} onMenu={() => setMenuOpen(true)} onNavigate={setPage} />

      <Sidebar
        role={user.role}
        open={menuOpen}
        activePage={page}
        onSelect={(next) => {
          setPage(next);
          setMenuOpen(false);
        }}
        onLogout={logout}
        onClose={() => setMenuOpen(false)}
      />

      <main className="relative z-10">
        <Page role={user.role} user={user} />
      </main>
    </div>
  );
}

const panelClass =
  "rounded-[26px] border border-slate-200/70 bg-white/65 shadow-[0_20px_70px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-2xl";
