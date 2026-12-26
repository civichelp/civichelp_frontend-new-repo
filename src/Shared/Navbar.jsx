
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";

import { auth } from "../lib/firebase";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const { user, userProfile, role, loading } = useAuth();
  const navigate = useNavigate();

  const isLoggedIn = !!user;
  const normalizedRole = role?.toLowerCase()?.trim();
  const isAdmin = normalizedRole === "admin";

  const closeMenu = () => {
    setMenuOpen(false);
    setProfileOpen(false);
  };

  const getInitial = () => {
    return (
      userProfile?.name?.trim()?.charAt(0)?.toUpperCase() ||
      user?.email?.trim()?.charAt(0)?.toUpperCase() ||
      "U"
    );
  };

  // Public navigation
  const navItems = [
    { name: "Home", to: "/", end: true },
    { name: "About", to: "/#about" },
    { name: "Features", to: "/#features" },
    { name: "How It Works", to: "/#how-it-works" },
  ];

  // Role-based navigation
  const roleItems = {
    citizen: [
      { name: "Dashboard", to: "/citizen/dashboard" },
      { name: "Submit Complaint", to: "/citizen/submit-complaint" },
      { name: "My Complaints", to: "/citizen/my-complaints" },
    ],

    authority: [
      { name: "Dashboard", to: "/authority" },
      { name: "All Complaints", to: "/authority/complaints" },
    ],

    admin: [
      { name: "Dashboard", to: "/admin/dashboard" },
      { name: "Manage Users", to: "/admin/users" },
      { name: "Manage Complaints", to: "/admin/complaints" },
      { name: "Manage Categories", to: "/admin/categories" },
      { name: "Manage Authorities", to: "/admin/authorities" },
    ],
  };

  const currentRoleItems = roleItems[normalizedRole] || [];

  // Prevent navigation flickering during authentication loading
  const visibleNavItems = loading
    ? []
    : isLoggedIn
      ? [navItems[0], ...currentRoleItems]
      : navItems;

  // Logout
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

  // Avatar
  const Avatar = ({ mobile = false }) => (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-[#102A43] font-bold text-white ${
        mobile ? "h-11 w-11 text-base" : "h-10 w-10 text-sm"
      }`}
    >
      {getInitial()}
    </div>
  );

  // Navigation links
  const NavigationLinks = ({ mobile = false }) => {
    if (loading) {
      return (
        <div
          className={`flex items-center gap-2 ${
            mobile ? "flex-col" : ""
          }`}
        >
          <div className="h-9 w-20 animate-pulse rounded-full bg-slate-200" />
          <div className="h-9 w-24 animate-pulse rounded-full bg-slate-200" />
        </div>
      );
    }

    return (
      <>
        {visibleNavItems.map((item) => {
          const compactClass = isAdmin && !mobile
            ? "px-3 py-2 text-[12px]"
            : "px-5 py-2.5";

          return item.end ? (
            <NavLink
              key={item.name}
              to={item.to}
              end
              onClick={mobile ? closeMenu : undefined}
              className={({ isActive }) =>
                `rounded-full text-sm font-semibold transition-all duration-300 ${
                  compactClass
                } ${
                  isActive
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-600 hover:text-blue-600"
                } ${mobile ? "block w-full rounded-xl" : ""}`
              }
            >
              {item.name}
            </NavLink>
          ) : (
            <a
              key={item.name}
              href={item.to}
              onClick={mobile ? closeMenu : undefined}
              className={`rounded-full text-sm font-semibold text-slate-600 transition-all duration-300 hover:bg-white hover:text-blue-600 hover:shadow-sm ${
                compactClass
              } ${mobile ? "block w-full rounded-xl" : ""}`}
            >
              {item.name}
            </a>
          );
        })}
      </>
    );
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">

        {/* BRAND */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3"
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-[#102A43] text-white shadow-lg shadow-blue-900/15">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-7 w-7"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M9 10h6M12 7v6"
                strokeLinecap="round"
              />
            </svg>

            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-blue-500" />
          </div>

          <div>
            <h1 className="text-[23px] font-extrabold leading-none tracking-tight text-[#102A43]">
              Civic<span className="text-blue-600">Help</span>
            </h1>

            <p className="mt-1 text-[9px] font-semibold uppercase tracking-[2px] text-slate-400">
              Your voice matters
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div
          className={`hidden min-h-[42px] items-center rounded-full border border-slate-200/80 bg-slate-50/80 md:flex ${
            isAdmin
              ? "gap-0 p-1"
              : "gap-1 p-1.5"
          }`}
        >
          <NavigationLinks />
        </div>

        {/* DESKTOP AUTH SECTION */}
        <div className="hidden min-w-[190px] items-center justify-end gap-5 md:flex">
          {loading ? (
            <div className="h-10 w-10 animate-pulse rounded-full bg-slate-200" />
          ) : !user ? (
            <>
              <Link
                to="/login"
                className="text-sm font-bold text-slate-700 transition hover:text-blue-600"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="group flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-200 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg"
              >
                Register
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </>
          ) : (
            <div className="relative">

              {/* PROFILE BUTTON */}
              <button
                type="button"
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-3 rounded-full border border-slate-200 bg-white p-1.5 pr-3 transition hover:bg-slate-50"
              >
                <Avatar />

                <span className="max-w-[150px] truncate text-sm font-semibold text-slate-700">
                  {userProfile?.name || user.displayName || user.email}
                </span>

                <svg
                  className={`h-4 w-4 text-slate-500 transition ${
                    profileOpen ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m6 9 6 6 6-6" strokeLinecap="round" />
                </svg>
              </button>

              {/* PROFILE DROPDOWN */}
              {profileOpen && (
                <div className="absolute right-0 top-14 z-[60] w-64 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
                  <div className="border-b border-slate-100 px-4 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar />

                      <div className="min-w-0">
                        <p className="truncate font-bold text-slate-800">
                          {userProfile?.name || user.displayName || "User"}
                        </p>

                        <p className="truncate text-xs text-slate-500">
                          {user.email}
                        </p>

                        <p className="mt-1 text-xs font-semibold capitalize text-blue-600">
                          {normalizedRole || "Loading role..."}
                        </p>
                      </div>
                    </div>
                  </div>

                  {currentRoleItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.to}
                      onClick={closeMenu}
                      className="block px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                    >
                      {item.name}
                    </Link>
                  ))}

                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex w-full items-center gap-3 border-t border-slate-100 px-4 py-3 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                  >
                    <span>↪</span>
                    {loggingOut ? "Logging out..." : "Logout"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-[#102A43] transition hover:bg-blue-50 md:hidden"
        >
          {menuOpen ? (
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </nav>

      {/* MOBILE NAVIGATION */}
      <div
        className={`grid transition-all duration-300 md:hidden ${
          menuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-2 border-t border-slate-100 bg-white px-5 py-5">

            <NavigationLinks mobile />

            <div className="border-t border-slate-100 pt-4">
              {loading ? (
                <div className="h-12 animate-pulse rounded-xl bg-slate-100" />
              ) : !user ? (
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="rounded-xl border border-slate-200 py-3 text-center text-sm font-bold text-slate-700 hover:bg-slate-50"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="rounded-xl bg-blue-600 py-3 text-center text-sm font-bold text-white hover:bg-blue-700"
                  >
                    Get Started →
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">

                  {/* MOBILE PROFILE */}
                  <div className="flex items-center gap-3 px-2">
                    <Avatar mobile />

                    <div className="min-w-0">
                      <p className="font-bold text-slate-800">
                        {userProfile?.name || user.displayName || "User"}
                      </p>

                      <p className="truncate text-xs text-slate-500">
                        {user.email}
                      </p>

                      <p className="mt-1 text-xs font-semibold capitalize text-blue-600">
                        {normalizedRole || "Loading role..."}
                      </p>
                    </div>
                  </div>

                  {/* MOBILE ROLE LINKS */}
                  {currentRoleItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.to}
                      onClick={closeMenu}
                      className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                    >
                      {item.name}
                    </Link>
                  ))}

                  {/* MOBILE LOGOUT */}
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="w-full rounded-xl bg-red-50 py-3 text-sm font-bold text-red-600 transition hover:bg-red-100 disabled:opacity-60"
                  >
                    {loggingOut ? "Logging out..." : "Logout"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
