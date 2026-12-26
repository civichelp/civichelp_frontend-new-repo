
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

const AuthorityLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      if (logout) await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const navItems = [
    {
      name: "Dashboard",
      path: "/authority",
      icon: "📊",
      end: true,
    },
    {
      name: "All Complaints",
      path: "/authority/complaints",
      icon: "📋",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F3F6FA] md:flex">

      {/* Sidebar */}
      <aside className="z-20 flex w-full flex-col bg-[#1E3A5F] text-white md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0">

        {/* Logo */}
        <div className="border-b border-white/10 px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl font-bold text-[#1E3A5F] shadow-sm">
              C
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                CivicHelp
              </h1>
              <p className="mt-0.5 text-xs font-medium tracking-wide text-blue-200">
                AUTHORITY PORTAL
              </p>
            </div>
          </div>
        </div>

        {/* User Profile */}
        <div className="px-5 pt-6">
          <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-[#1E3A5F]">
                {(user?.displayName || user?.email || "A")
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-blue-200">
                  Logged in as
                </p>

                <p className="mt-1 truncate text-sm font-semibold text-white">
                  {user?.displayName || user?.email || "Authority"}
                </p>

                <p className="mt-0.5 text-xs text-blue-200">
                  Authority Account
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-5 py-7">
          <p className="mb-4 px-3 text-[11px] font-semibold uppercase tracking-[1.5px] text-blue-300">
            Main Menu
          </p>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-white text-[#1E3A5F] shadow-md"
                      : "text-blue-100 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg text-lg transition ${
                        isActive
                          ? "bg-blue-50"
                          : "bg-white/10 group-hover:bg-white/15"
                      }`}
                    >
                      {item.icon}
                    </span>

                    <span className="flex-1">{item.name}</span>

                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#1E3A5F]"></span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="border-t border-white/10 p-5">
          <div className="mb-4 rounded-xl bg-white/5 p-3">
            <p className="text-xs leading-5 text-blue-200">
              Manage citizen complaints and keep track of their progress
              from your authority dashboard.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-red-300/20 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-100 transition hover:border-red-300/40 hover:bg-red-500/20"
          >
            <span>↪</span>
            Logout
          </button>

          <p className="mt-5 text-center text-[11px] text-blue-300">
            © 2026 CivicHelp. All rights reserved.
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1">
        <div className="min-h-screen">
          {/* Top Bar */}
          <header className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white/95 px-5 py-4 backdrop-blur-md md:px-8">
            <div>
              <p className="text-xs font-medium text-gray-400">
                CivicHelp / Authority
              </p>

              <h2 className="mt-1 text-sm font-bold text-[#1E3A5F] md:text-base">
                Authority Management Panel
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-gray-700">
                  {user?.displayName || "Authority"}
                </p>
                <p className="text-xs text-gray-400">
                  Authority Account
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 font-bold text-[#1E3A5F]">
                {(user?.displayName || user?.email || "A")
                  .charAt(0)
                  .toUpperCase()}
              </div>
            </div>
          </header>

          {/* Page Content */}
          <div className="p-4 md:p-7 lg:p-8">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};

export default AuthorityLayout;
