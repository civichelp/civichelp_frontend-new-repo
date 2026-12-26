
import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

const MyComplaints = () => {
  const { user } = useAuth();

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  // Safely read API response
  const getResponseData = async (response) => {
    const contentType = response.headers.get("content-type");

    if (!contentType || !contentType.includes("application/json")) {
      const text = await response.text();

      console.error("Non-JSON response:", text);

      throw new Error(
        `Server returned an invalid response. Status: ${response.status}. Check API URL and backend routes.`
      );
    }

    return response.json();
  };

  // Fetch citizen complaints
  const fetchComplaints = async () => {
    if (!user) return;

    try {
      setLoading(true);
      setError("");

      const token = await user.getIdToken();

      const response = await fetch(
        `${API_URL}/api/complaints/my`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await getResponseData(response);

      if (!response.ok) {
        throw new Error(data.message || "Failed to load complaints");
      }

      setComplaints(data.complaints || data.list || []);
    } catch (err) {
      console.error("Fetch complaints error:", err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchComplaints();
    } else {
      setLoading(false);
    }
  }, [user]);

  // Delete complaint
  const handleDelete = async (complaintId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this complaint?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(complaintId);
      setError("");

      const token = await user.getIdToken();

      const response = await fetch(
        `${API_URL}/api/complaints/${complaintId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await getResponseData(response);

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete complaint");
      }

      setComplaints((previous) =>
        previous.filter((item) => item._id !== complaintId)
      );
    } catch (err) {
      console.error("Delete complaint error:", err);
      setError(err.message || "Could not delete complaint");
    } finally {
      setDeletingId(null);
    }
  };

  // Status styles
  const getStatusStyle = (status) => {
    switch (status) {
      case "Resolved":
        return "bg-green-50 text-green-700 border border-green-200";

      case "In Progress":
        return "bg-blue-50 text-blue-700 border border-blue-200";

      case "Under Review":
        return "bg-purple-50 text-purple-700 border border-purple-200";

      case "Rejected":
        return "bg-red-50 text-red-700 border border-red-200";

      default:
        return "bg-amber-50 text-amber-700 border border-amber-200";
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-[#F3F6FA] flex items-center justify-center px-4">
        <div className="text-center bg-white rounded-2xl shadow-sm border border-gray-100 p-10">
          <span className="loading loading-spinner loading-lg text-[#1E3A5F]"></span>
          <p className="mt-4 text-gray-600 font-medium">
            Loading your complaints...
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F3F6FA] flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-sm p-10 text-center max-w-md w-full">
          <h2 className="text-xl font-bold text-[#1E3A5F] mb-2">
            Login Required
          </h2>
          <p className="text-gray-500">
            Please login to view your complaints.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F6FA] py-8 sm:py-10 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Page Header */}
        <div className="bg-[#1E3A5F] rounded-2xl sm:rounded-3xl p-6 sm:p-9 mb-8 text-white shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <p className="text-blue-200 text-sm font-medium mb-2">
                CITIZEN PORTAL
              </p>

              <h1 className="text-2xl sm:text-3xl font-bold">
                My Complaints
              </h1>

              <p className="text-blue-100 mt-2 text-sm sm:text-base">
                View and manage all the complaints you have submitted.
              </p>
            </div>

            <div className="bg-white/10 border border-white/20 rounded-xl px-6 py-4">
              <p className="text-blue-100 text-sm">
                Total Complaints
              </p>

              <p className="text-3xl font-bold mt-1">
                {complaints.length}
              </p>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-5 py-4 rounded-xl mb-6 flex items-start gap-3">
            <span className="text-lg">⚠️</span>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {complaints.length === 0 ? (
          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-10 sm:p-16 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 flex items-center justify-center mb-5">
              <svg
                className="w-10 h-10 text-[#1E3A5F]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.6"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 011.414 0L19 8v11a2 2 0 01-2 2z"
                />
              </svg>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-[#1E3A5F]">
              No Complaints Found
            </h2>

            <p className="text-gray-500 mt-3 max-w-md mx-auto leading-relaxed">
              You have not submitted any complaints yet. Your submitted complaints will appear here.
            </p>
          </div>
        ) : (
          <>
            {/* Section Heading */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
              <div>
                <h2 className="text-xl font-bold text-[#1E3A5F]">
                  Submitted Reports
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Keep track of the progress of your reports.
                </p>
              </div>

              <p className="text-sm text-gray-500">
                Showing {complaints.length} complaints
              </p>
            </div>

            {/* Complaint Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {complaints.map((item) => (
                <div
                  key={item._id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
                >
                  {/* Complaint Image */}
                  {item.imageURL ? (
                    <img
                      src={item.imageURL}
                      alt={item.title || "Complaint"}
                      className="w-full h-52 object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <div className="w-full h-44 bg-[#EDF2F8] flex flex-col items-center justify-center text-gray-400 gap-2">
                      <svg
                        className="w-10 h-10"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M3 16l5-5 4 4 4-6 5 7M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>

                      <span className="text-sm font-medium">
                        No image uploaded
                      </span>
                    </div>
                  )}

                  <div className="p-5 sm:p-6">

                    {/* Title and Status */}
                    <div className="flex justify-between items-start gap-3 mb-5">
                      <h2 className="text-lg sm:text-xl font-bold text-[#1E3A5F] break-words">
                        {item.title}
                      </h2>

                      <span
                        className={`text-xs font-semibold px-3 py-1.5 rounded-full whitespace-nowrap ${getStatusStyle(
                          item.status
                        )}`}
                      >
                        {item.status || "Submitted"}
                      </span>
                    </div>

                    {/* Complaint Information */}
                    <div className="space-y-3 border-b border-gray-100 pb-5">

                      <div className="flex items-start gap-3">
                        <span className="text-[#1E3A5F] mt-0.5">📁</span>

                        <div>
                          <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">
                            Category
                          </p>
                          <p className="text-sm text-gray-700 font-medium mt-0.5">
                            {item.category || "N/A"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <span className="text-[#1E3A5F] mt-0.5">📍</span>

                        <div>
                          <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">
                            Location
                          </p>
                          <p className="text-sm text-gray-700 font-medium mt-0.5 break-words">
                            {item.location || "N/A"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <span className="text-[#1E3A5F] mt-0.5">📅</span>

                        <div>
                          <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">
                            Submitted Date
                          </p>
                          <p className="text-sm text-gray-700 font-medium mt-0.5">
                            {item.createdAt
                              ? new Date(item.createdAt).toLocaleDateString()
                              : "N/A"}
                          </p>
                        </div>
                      </div>

                    </div>

                    {/* Description */}
                    <div className="mt-5">
                      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-2">
                        Description
                      </p>

                      <p className="text-sm text-gray-600 leading-relaxed break-words">
                        {item.description}
                      </p>
                    </div>

                    {/* Delete Button */}
                    <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
                      <button
                        onClick={() => handleDelete(item._id)}
                        disabled={deletingId === item._id}
                        className="inline-flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {deletingId === item._id ? (
                          <>
                            <span className="loading loading-spinner loading-xs"></span>
                            Deleting...
                          </>
                        ) : (
                          <>
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                            Delete Complaint
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default MyComplaints;
