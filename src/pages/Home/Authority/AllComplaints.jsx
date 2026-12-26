
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

const AllComplaints = () => {
  const { user } = useAuth();

  const [complaints, setComplaints] = useState([]);
  const [status, setStatus] = useState("All");
  const [category, setCategory] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchComplaints = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const token = await user.getIdToken();

        const params = new URLSearchParams();

        if (status !== "All") {
          params.append("status", status);
        }

        if (category !== "All") {
          params.append("category", category);
        }

        const queryString = params.toString();
        const url = queryString
          ? `${API_URL}/api/authority/complaints?${queryString}`
          : `${API_URL}/api/authority/complaints`;

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data?.message || "Failed to load complaints"
          );
        }

        setComplaints(data.complaints || []);
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error(err);
        setError(err.message || "Failed to load complaints");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchComplaints();

    return () => controller.abort();
  }, [user, status, category]);

  const getStatusStyle = (value) => {
    const styles = {
      Submitted: "bg-amber-50 text-amber-700 border-amber-200",
      "Under Review": "bg-purple-50 text-purple-700 border-purple-200",
      "In Progress": "bg-orange-50 text-orange-700 border-orange-200",
      Resolved: "bg-green-50 text-green-700 border-green-200",
      Rejected: "bg-red-50 text-red-700 border-red-200",
    };

    return styles[value] || "bg-gray-100 text-gray-700 border-gray-200";
  };

  return (
    <div className="min-h-screen bg-[#F3F6FA] px-4 py-6 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#59718D] mb-2">
              Authority Portal / Complaints
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1E3A5F]">
              All Complaints
            </h1>

            <p className="mt-2 text-sm sm:text-base text-gray-500">
              Review citizen reports and manage their resolution progress.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-[#1E3A5F] text-lg">
              ▤
            </div>

            <div>
              <p className="text-xs text-gray-400 font-medium">
                Total Results
              </p>
              <p className="text-xl font-bold text-[#1E3A5F]">
                {complaints.length}
              </p>
            </div>
          </div>
        </div>

        {/* Filter Panel */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6 mb-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="text-base font-bold text-[#1E3A5F]">
                Filter Complaints
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                Narrow down reports by status or category.
              </p>
            </div>

            <span className="text-xs font-medium text-gray-400">
              Refine your results
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Complaint Status
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-[#FAFBFD] px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-[#1E3A5F] focus:ring-2 focus:ring-[#1E3A5F]/10"
              >
                <option value="All">All Statuses</option>
                <option value="Submitted">Submitted</option>
                <option value="Under Review">Under Review</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Complaint Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-[#FAFBFD] px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-[#1E3A5F] focus:ring-2 focus:ring-[#1E3A5F]/10"
              >
                <option value="All">All Categories</option>
                <option value="Road">Road</option>
                <option value="Waste">Waste</option>
                <option value="Drainage">Drainage</option>
                <option value="Streetlight">Streetlight</option>
                <option value="Water Supply">Water Supply</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {(status !== "All" || category !== "All") && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs text-gray-400">Active filters:</span>

              {status !== "All" && (
                <span className="rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-medium text-[#1E3A5F]">
                  {status}
                </span>
              )}

              {category !== "All" && (
                <span className="rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-medium text-[#1E3A5F]">
                  {category}
                </span>
              )}

              <button
                onClick={() => {
                  setStatus("All");
                  setCategory("All");
                }}
                className="text-xs font-semibold text-red-500 hover:text-red-700 ml-1"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Results Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
          <div>
            <h2 className="text-lg font-bold text-[#1E3A5F]">
              Complaint Records
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Citizen-submitted public issue reports
            </p>
          </div>

          <span className="text-xs font-medium text-gray-500">
            {complaints.length} result(s)
          </span>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center shadow-sm">
            <span className="loading loading-spinner loading-lg text-[#1E3A5F]"></span>
            <p className="mt-4 text-sm font-medium text-gray-500">
              Loading complaints...
            </p>
          </div>
        ) : complaints.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-2xl border border-gray-100 p-10 sm:p-16 text-center shadow-sm">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 text-[#1E3A5F] flex items-center justify-center mx-auto text-3xl mb-5">
              ▤
            </div>

            <h3 className="text-lg font-bold text-[#1E3A5F]">
              No Complaints Found
            </h3>

            <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
              There are no complaints matching your selected filters.
              Try changing the filters to see more results.
            </p>
          </div>
        ) : (
          /* Complaint Cards */
          <div className="grid gap-6 lg:grid-cols-2">
            {complaints.map((item) => (
              <div
                key={item._id}
                className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden"
              >
                {/* Complaint Image */}
                {item.imageURL ? (
                  <div className="relative h-48 sm:h-52 overflow-hidden bg-[#EDF2F8]">
                    <img
                      src={item.imageURL}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />

                    <div className="absolute top-4 left-4">
                      <span className="rounded-lg bg-white/95 backdrop-blur-sm px-3 py-1.5 text-xs font-bold text-[#1E3A5F] shadow-sm">
                        {item.category}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="h-32 bg-[#EDF2F8] flex items-center justify-center">
                    <div className="text-center text-[#8093AA]">
                      <span className="text-3xl">▧</span>
                      <p className="text-xs font-medium mt-1">
                        No image attached
                      </p>
                    </div>
                  </div>
                )}

                <div className="p-5 sm:p-6">

                  {/* Category and Status */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center gap-2 rounded-lg bg-blue-50 border border-blue-100 px-3 py-1.5 text-xs font-semibold text-[#1E3A5F]">
                      {item.category || "Uncategorized"}
                    </span>

                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-semibold ${getStatusStyle(
                        item.status
                      )}`}
                    >
                      {item.status || "Submitted"}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#1E3A5F] leading-snug break-words">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-sm text-gray-500 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>

                  {/* Complaint Details */}
                  <div className="mt-5 pt-4 border-t border-gray-100 space-y-3">

                    <div className="flex items-start gap-3">
                      <span className="text-[#59718D] text-base">📍</span>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider font-semibold text-gray-400">
                          Location
                        </p>
                        <p className="text-sm text-gray-700 mt-0.5 break-words">
                          {item.location || "N/A"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="text-[#59718D] text-base">◷</span>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider font-semibold text-gray-400">
                          Submitted On
                        </p>
                        <p className="text-sm text-gray-700 mt-0.5">
                          {item.createdAt
                            ? new Date(item.createdAt).toLocaleString()
                            : "N/A"}
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* Details Button */}
                  <Link
                    to={`/authority/complaints/${item._id}`}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E3A5F] px-5 py-3.5 text-center text-sm font-semibold text-white hover:bg-[#294D78] transition-colors duration-200"
                  >
                    View Details & Update
                    <span className="text-lg">→</span>
                  </Link>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default AllComplaints;
