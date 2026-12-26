
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../../context/AuthContext";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

const ManageUsers = () => {
  const { user } = useAuth();

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      if (!user) return;

      try {
        setLoading(true);
        setError("");

        const token = await user.getIdToken();

        const response = await fetch(`${API_URL}/api/admin/users`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load users");
        }

        setUsers(data.users || []);
      } catch (err) {
        console.error("Manage users error:", err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [user]);

  const filteredUsers = useMemo(() => {
    return users.filter((item) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        (item.name || "").toLowerCase().includes(searchText) ||
        (item.email || "").toLowerCase().includes(searchText);

      const matchesRole =
        roleFilter === "All" || item.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  const getRoleStyle = (role) => {
    switch (role) {
      case "admin":
        return "bg-purple-100 text-purple-700 ring-purple-200";
      case "authority":
        return "bg-blue-100 text-blue-700 ring-blue-200";
      default:
        return "bg-emerald-100 text-emerald-700 ring-emerald-200";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center rounded-3xl bg-slate-50">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="mt-5 text-sm font-semibold text-slate-500">
            Loading users...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-100 bg-white p-8 shadow-sm sm:p-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-2xl">
          ⚠️
        </div>

        <h2 className="mt-5 text-xl font-bold text-slate-800">
          Failed to load users
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">{error}</p>

        <button
          onClick={() => window.location.reload()}
          className="mt-6 rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-full space-y-9 bg-slate-50/70 p-4 pb-10 sm:space-y-10 sm:p-7 lg:p-9">

      {/* Page Header */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-blue-800 p-7 text-white shadow-lg sm:p-10">
        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/5" />
        <div className="absolute -bottom-28 right-32 h-64 w-64 rounded-full bg-blue-400/10" />

        <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-semibold tracking-wider text-blue-100">
                CIVICHELP ADMINISTRATION
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Manage Users
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100/80 sm:text-base">
              View and manage all registered users on your CivicHelp
              platform. Search accounts and filter users by their roles.
            </p>
          </div>

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl backdrop-blur-sm">
            👥
          </div>
        </div>
      </section>

      {/* User Summary */}
      <section>
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
            User Information
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            User Statistics
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Overview of registered platform accounts.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-white p-7 shadow-sm transition hover:shadow-md sm:p-9">
          <div className="absolute right-0 top-0 h-full w-2 bg-blue-500" />

          <div className="flex items-center justify-between gap-5">
            <div>
              <p className="text-sm font-semibold text-slate-500">
                Total Registered Users
              </p>

              <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-blue-700 sm:text-5xl">
                {users.length.toLocaleString()}
              </h2>

              <p className="mt-3 text-xs text-slate-400">
                All registered CivicHelp accounts
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-3xl sm:h-20 sm:w-20 sm:text-4xl">
              👥
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-slate-900">
            Find Users
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Search by name or email and filter by account role.
          </p>
        </div>

        <div className="flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">
              🔍
            </span>

            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
            />
          </div>

          <div className="relative md:w-56">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full cursor-pointer appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 pr-10 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
            >
              <option value="All">All Roles</option>
              <option value="citizen">Citizen</option>
              <option value="authority">Authority</option>
              <option value="admin">Admin</option>
            </select>

            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400">
              ▼
            </span>
          </div>
        </div>
      </section>

      {/* Users Table */}
      <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-6 py-7 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              All Users
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Manage and review registered accounts.
            </p>
          </div>

          <span className="w-fit rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
            {filteredUsers.length} Users Found
          </span>
        </div>

        {filteredUsers.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-3xl">
              👤
            </div>
            <h3 className="mt-5 font-bold text-slate-700">
              No users found
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">
              No accounts match your search or selected role.
              Try changing your search or filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-slate-50/80 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-7 py-5 font-bold">User</th>
                  <th className="px-7 py-5 font-bold">Email Address</th>
                  <th className="px-7 py-5 font-bold">Role</th>
                  <th className="px-7 py-5 font-bold">Joined Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredUsers.map((item) => (
                  <tr
                    key={item._id}
                    className="transition-colors duration-200 hover:bg-blue-50/40"
                  >
                    <td className="px-7 py-5">
                      <div className="flex items-center gap-4">
                        {item.photoURL ? (
                          <img
                            src={item.photoURL}
                            alt={item.name || "User"}
                            className="h-12 w-12 rounded-2xl border border-slate-100 object-cover shadow-sm"
                          />
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-base font-bold text-blue-700">
                            {(item.name || item.email || "U")
                              .charAt(0)
                              .toUpperCase()}
                          </div>
                        )}

                        <span className="font-semibold text-slate-800">
                          {item.name || "No name"}
                        </span>
                      </div>
                    </td>

                    <td className="px-7 py-5 text-slate-500">
                      {item.email || "No email"}
                    </td>

                    <td className="px-7 py-5">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold capitalize ring-1 ring-inset ${getRoleStyle(
                          item.role
                        )}`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {item.role || "citizen"}
                      </span>
                    </td>

                    <td className="px-7 py-5 font-medium text-slate-500">
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filteredUsers.length > 0 && (
          <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-4 sm:px-8">
            <p className="text-xs font-medium text-slate-500">
              Showing {filteredUsers.length} of {users.length} registered users
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default ManageUsers;
