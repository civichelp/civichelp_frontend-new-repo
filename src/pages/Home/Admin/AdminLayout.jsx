
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { auth } from "../../../lib/firebase";
import { signOut } from "firebase/auth";

const NAV_ITEMS = [
  { name: "Dashboard", path: "/admin/dashboard", icon: "📊" },
  { name: "Manage Users", path: "/admin/users", icon: "👥" },
  { name: "Manage Complaints", path: "/admin/complaints", icon: "📋" },
  { name: "Manage Categories", path: "/admin/categories", icon: "📁" },
  { name: "Manage Authorities", path: "/admin/authorities", icon: "🏢" },
];

const SidebarContent = ({
  user,
  userProfile,
  loggingOut,
  onLogout,
  onCloseMenu,
}) => (
  <>
    {/* Logo */}
    <div className="border-b border-slate-700 px-6 py-6">
      <h1 className="text-2xl font-extrabold text-white">
        Civic<span className="text-blue-400">Help</span>
      </h1>
      <p className="mt-1 text-xs tracking-wider text-slate-400">
        ADMIN PANEL
      </p>
    </div>

    {/* Admin Profile */}
    <div className="mx-4 mt-6 flex items-center gap-3 rounded-xl bg-slate-800 p-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
        {userProfile?.name?.trim()?.charAt(0)?.toUpperCase() ||
          user?.displayName?.charAt(0)?.toUpperCase() ||
          user?.email?.charAt(0)?.toUpperCase() ||
          "A"}
      </div>

      <div className="min-w-0">
        <p className="truncate text-sm font-bold text-white">
          {userProfile?.name || user?.displayName || "Admin"}
        </p>
        <p className="truncate text-xs text-slate-400">
          {user?.email}
        </p>
        <p className="mt-1 text-xs font-semibold capitalize text-blue-400">
          Admin
        </p>
      </div>
    </div>

    {/* Navigation */}
    <nav className="mt-8 flex-1 space-y-2 px-4">
      <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-slate-500">
        Main Menu
      </p>

      {NAV_ITEMS.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          onClick={onCloseMenu}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
              isActive
                ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`
          }
        >
          <span className="text-lg">{item.icon}</span>
          {item.name}
        </NavLink>
      ))}
    </nav>

    {/* Logout */}
    <div className="border-t border-slate-700 p-4">
      <button
        type="button"
        onClick={onLogout}
        disabled={loggingOut}
        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white disabled:opacity-50"
      >
        <span>↪</span>
        {loggingOut ? "Logging out..." : "Logout"}
      </button>
    </div>
  </>
);

const AdminLayout = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const { user, userProfile } = useAuth();
  const navigate = useNavigate();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = async () => {
    if (loggingOut) return;

    try {
      setLoggingOut(true);
      await signOut(auth);
      closeMenu();
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-72 flex-col bg-[#102A43] lg:flex">
        <SidebarContent
          user={user}
          userProfile={userProfile}
          loggingOut={loggingOut}
          onLogout={handleLogout}
          onCloseMenu={closeMenu}
        />
      </aside>

      {/* Mobile Header */}
      <div className="sticky top-0 z-30 flex items-center justify-between bg-[#102A43] px-5 py-4 text-white lg:hidden">
        <h1 className="text-xl font-extrabold">
          Civic<span className="text-blue-400">Help</span>
        </h1>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle admin menu"
          aria-expanded={menuOpen}
          className="rounded-lg border border-slate-600 px-3 py-2 transition hover:bg-slate-700"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Sidebar */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={closeMenu}
          />

          <aside className="relative flex h-full w-72 flex-col bg-[#102A43]">
            <SidebarContent
              user={user}
              userProfile={userProfile}
              loggingOut={loggingOut}
              onLogout={handleLogout}
              onCloseMenu={closeMenu}
            />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="min-h-screen lg:ml-72">
        {/* Page Header */}
        <div className="border-b border-slate-200 bg-white px-6 py-5 lg:px-10">
          <h2 className="text-xl font-bold text-[#102A43]">
            Admin Panel
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage and monitor the CivicHelp platform.
          </p>
        </div>

        {/* Child Pages */}
        <div className="p-5 lg:p-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
