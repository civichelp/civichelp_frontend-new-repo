
import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

const statuses = [
  "All",
  "Submitted",
  "Under Review",
  "In Progress",
  "Resolved",
  "Rejected",
];

const ManageComplaints = () => {
  const { user } = useAuth();

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [category, setCategory] = useState("All");

  const getComplaints = async () => {
    try {
      setLoading(true);
      setError("");

      if (!user) return;

      const token = await user.getIdToken();

      const params = new URLSearchParams();

      if (search.trim()) params.append("search", search.trim());
      if (status !== "All") params.append("status", status);
      if (category !== "All") params.append("category", category);

      const response = await fetch(
        `${API_URL}/api/admin/complaints?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load complaints");
      }

      setComplaints(data.complaints || []);
    } catch (err) {
      console.error("Manage complaints error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getComplaints();
  }, [user, search, status, category]);

  const categories = [
    ...new Set(complaints.map((item) => item.category).filter(Boolean)),
  ];

  const getStatusStyle = (value) => {
    switch (value) {
      case "Resolved":
        return "bg-emerald-100 text-emerald-700 ring-emerald-200";

      case "Rejected":
        return "bg-red-100 text-red-700 ring-red-200";

      case "In Progress":
        return "bg-blue-100 text-blue-700 ring-blue-200";

      case "Under Review":
        return "bg-amber-100 text-amber-700 ring-amber-200";

      default:
        return "bg-slate-100 text-slate-700 ring-slate-200";
    }
  };

  if (loading && complaints.length === 0) {
    return (
      <div className="flex min-h-[400px] items-center justify-center rounded-3xl bg-slate-50">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="mt-5 text-sm font-semibold text-slate-500">
            Loading complaints...
          </p>
        </div>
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
              Manage Complaints
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100/80 sm:text-base">
              View and monitor community complaints submitted through
              CivicHelp. Track their categories, locations and current
              resolution status.
            </p>
          </div>

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl backdrop-blur-sm">
            📋
          </div>
        </div>
      </section>

      {/* Complaint Summary */}
      <section>
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
            Complaint Information
          </p>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Complaint Statistics
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Overview of complaints matching your current filters.
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-white p-7 shadow-sm transition hover:shadow-md sm:p-9">
          <div className="absolute right-0 top-0 h-full w-2 bg-blue-500" />

          <div className="flex items-center justify-between gap-5">
            <div>
              <p className="text-sm font-semibold text-slate-500">
                Total Complaints Found
              </p>

              <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-blue-700 sm:text-5xl">
                {complaints.length.toLocaleString()}
              </h2>

              <p className="mt-3 text-xs text-slate-400">
                Complaints matching selected filters
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-3xl sm:h-20 sm:w-20 sm:text-4xl">
              📋
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-slate-900">
            Find Complaints
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Search complaints and narrow down results using filters.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">
              🔍
            </span>

            <input
              type="text"
              placeholder="Search title, email or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
            />
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
          >
            {statuses.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Statuses" : item}
              </option>
            ))}
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
          >
            <option value="All">All Categories</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Error Message */}
      {error && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-5 text-sm text-red-700">
          <span className="text-lg">⚠️</span>
          <div>
            <p className="font-bold">Unable to load complaints</p>
            <p className="mt-1">{error}</p>
          </div>
        </div>
      )}

      {/* Complaints Table */}
      <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-6 py-7 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              All Complaints
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Review submitted complaints and their current status.
            </p>
          </div>

          <span className="w-fit rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700">
            {complaints.length} Complaints Found
          </span>
        </div>

        {complaints.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-3xl">
              📋
            </div>

            <h3 className="mt-5 font-bold text-slate-700">
              No complaints found
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">
              There are no complaints matching your selected filters.
              Try changing your search or filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-slate-50/80 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-7 py-5 font-bold">Complaint</th>
                  <th className="px-7 py-5 font-bold">Category</th>
                  <th className="px-7 py-5 font-bold">Citizen Email</th>
                  <th className="px-7 py-5 font-bold">Location</th>
                  <th className="px-7 py-5 font-bold">Date</th>
                  <th className="px-7 py-5 font-bold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {complaints.map((complaint) => (
                  <tr
                    key={complaint._id}
                    className="transition-colors duration-200 hover:bg-blue-50/40"
                  >
                    <td className="max-w-[230px] px-7 py-6 font-semibold text-slate-800">
                      {complaint.title}
                    </td>

                    <td className="px-7 py-6">
                      <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
                        {complaint.category}
                      </span>
                    </td>

                    <td className="px-7 py-6 text-slate-500">
                      {complaint.userEmail || "N/A"}
                    </td>

                    <td className="max-w-[200px] px-7 py-6 text-slate-500">
                      {complaint.location}
                    </td>

                    <td className="whitespace-nowrap px-7 py-6 font-medium text-slate-500">
                      {complaint.createdAt
                        ? new Date(complaint.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>

                    <td className="px-7 py-6">
                      <span
                        className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-bold ring-1 ring-inset ${getStatusStyle(
                          complaint.status
                        )}`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {complaint.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {complaints.length > 0 && (
          <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-4 sm:px-8">
            <p className="text-xs font-medium text-slate-500">
              Showing {complaints.length} complaints
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default ManageComplaints;
