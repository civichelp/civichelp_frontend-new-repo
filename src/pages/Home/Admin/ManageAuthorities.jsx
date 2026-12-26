
import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

const ManageAuthorities = () => {
  const { user } = useAuth();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const getToken = async () => {
    if (!user) return null;
    return await user.getIdToken();
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const token = await getToken();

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
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchUsers();
  }, [user]);

  const updateRole = async (selectedUser, newRole) => {
    const action =
      newRole === "authority"
        ? "assign this user as an Authority"
        : "remove this user's Authority role";

    const confirmed = window.confirm(
      `Are you sure you want to ${action}?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(selectedUser._id);
      setMessage("");
      setError("");

      const token = await getToken();

      const response = await fetch(
        `${API_URL}/api/admin/users/${selectedUser._id}/role`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            role: newRole,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update role");
      }

      setMessage(data.message || "Role updated successfully");

      await fetchUsers();
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredUsers = users.filter((item) => {
    const matchesSearch =
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.email?.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" || item.role === filter;

    return (
      matchesSearch &&
      matchesFilter &&
      item.role !== "admin"
    );
  });

  const authorityCount = users.filter(
    (item) => item.role === "authority"
  ).length;

  const citizenCount = users.filter(
    (item) => item.role === "citizen"
  ).length;

  return (
    <div className="min-h-full space-y-9 bg-slate-50/70 p-4 pb-10 sm:space-y-10 sm:p-7 lg:p-9">

      {/* Hero Header */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-blue-800 px-6 py-9 text-white shadow-lg sm:px-9 sm:py-11">
        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/5" />
        <div className="absolute -bottom-32 right-40 h-64 w-64 rounded-full bg-blue-400/10" />

        <div className="relative z-10">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-blue-100">
            CIVICHELP ADMINISTRATION
          </span>

          <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
            Manage Authorities
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            Manage authority access and assign responsibilities
            to registered users across the CivicHelp platform.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-blue-100">
            <span className="rounded-xl border border-white/15 bg-white/10 px-4 py-2">
              User Management
            </span>
            <span className="rounded-xl border border-white/15 bg-white/10 px-4 py-2">
              Role Assignment
            </span>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2">

        <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-9">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Authorities
              </p>

              <h2 className="mt-3 text-4xl font-bold tracking-tight text-blue-700">
                {authorityCount}
              </h2>

              <p className="mt-3 text-sm text-slate-500">
                Users with authority access
              </p>
            </div>

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
              🏢
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-9">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Available Citizens
              </p>

              <h2 className="mt-3 text-4xl font-bold tracking-tight text-emerald-600">
                {citizenCount}
              </h2>

              <p className="mt-3 text-sm text-slate-500">
                Users eligible for authority assignment
              </p>
            </div>

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-3xl">
              👥
            </div>
          </div>
        </div>

      </section>

      {/* Messages */}
      {message && (
        <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-5 text-sm text-emerald-700">
          <span className="text-lg">✓</span>
          <p className="font-medium">{message}</p>
        </div>
      )}

      {error && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-6 py-5 text-sm text-red-600">
          <span className="text-lg">!</span>
          <p className="font-medium">{error}</p>
        </div>
      )}

      {/* Search and Filter */}
      <section className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-800">
            Find Users
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Search registered users or filter them by their current role.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-[1fr_240px]">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Search Users
            </label>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">
                🔍
              </span>

              <input
                type="text"
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3.5 pl-12 pr-4 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Filter by Role
            </label>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
            >
              <option value="all">All Users</option>
              <option value="authority">Authorities</option>
              <option value="citizen">Citizens</option>
            </select>
          </div>
        </div>
      </section>

      {/* Users Table */}
      <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">

        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-6 py-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              User Role Management
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Assign or remove authority access from registered users.
            </p>
          </div>

          <span className="w-fit rounded-xl bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            {filteredUsers.length} Users
          </span>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center px-6 py-20 text-slate-500">
            <div className="h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
            <p className="mt-4 text-sm font-medium">
              Loading users...
            </p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="px-6 py-20 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-3xl">
              👥
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-700">
              No Users Found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try changing your search or filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-slate-50/80 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-7 py-5 font-semibold">User</th>
                  <th className="px-7 py-5 font-semibold">Email</th>
                  <th className="px-7 py-5 font-semibold">Current Role</th>
                  <th className="px-7 py-5 font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredUsers.map((item) => (
                  <tr
                    key={item._id}
                    className="transition hover:bg-blue-50/40"
                  >
                    <td className="px-7 py-6">
                      <div className="flex items-center gap-4">
                        {item.photoURL ? (
                          <img
                            src={item.photoURL}
                            alt={item.name || "User"}
                            className="h-12 w-12 rounded-full border-2 border-slate-100 object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 text-base font-bold text-blue-700">
                            {item.name?.charAt(0)?.toUpperCase() || "U"}
                          </div>
                        )}

                        <div>
                          <p className="font-semibold text-slate-800">
                            {item.name || "Unknown"}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            Registered User
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-7 py-6 text-slate-600">
                      {item.email}
                    </td>

                    <td className="px-7 py-6">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${
                          item.role === "authority"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            item.role === "authority"
                              ? "bg-blue-500"
                              : "bg-emerald-500"
                          }`}
                        />
                        {item.role}
                      </span>
                    </td>

                    <td className="px-7 py-6">
                      {item.role === "citizen" ? (
                        <button
                          onClick={() =>
                            updateRole(item, "authority")
                          }
                          disabled={updatingId === item._id}
                          className="rounded-xl bg-blue-600 px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {updatingId === item._id
                            ? "Updating..."
                            : "Assign Authority"}
                        </button>
                      ) : (
                        <button
                          onClick={() =>
                            updateRole(item, "citizen")
                          }
                          disabled={updatingId === item._id}
                          className="rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-xs font-semibold text-red-600 transition hover:border-red-300 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {updatingId === item._id
                            ? "Updating..."
                            : "Remove Authority"}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && filteredUsers.length > 0 && (
          <div className="border-t border-slate-100 bg-slate-50/50 px-7 py-5">
            <p className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-700">
                {filteredUsers.length}
              </span>{" "}
              users
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default ManageAuthorities;
