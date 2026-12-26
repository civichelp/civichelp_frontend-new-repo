
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

const getStatusStyle = (status) => {
  const styles = {
    Submitted: "bg-amber-50 text-amber-700 border-amber-200",
    "Under Review": "bg-purple-50 text-purple-700 border-purple-200",
    "In Progress": "bg-orange-50 text-orange-700 border-orange-200",
    Resolved: "bg-green-50 text-green-700 border-green-200",
    Rejected: "bg-red-50 text-red-700 border-red-200",
  };

  return styles[status] || "bg-gray-100 text-gray-700 border-gray-200";
};

const ComplaintDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [complaint, setComplaint] = useState(null);
  const [status, setStatus] = useState("");
  const [progressMessage, setProgressMessage] = useState("");

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        setLoading(true);
        setError("");

        if (!user) return;

        const token = await user.getIdToken();

        const response = await fetch(
          `${API_URL}/api/complaints/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load complaint"
          );
        }

        setComplaint(data.complaint);
        setStatus(data.complaint.status);
      } catch (error) {
        console.error(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchComplaint();
  }, [user, id]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!progressMessage.trim()) {
      setError("Please enter a progress update.");
      return;
    }

    try {
      setUpdating(true);

      const token = await user.getIdToken();

      const response = await fetch(
        `${API_URL}/api/authority/complaints/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status,
            progressMessage: progressMessage.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update complaint"
        );
      }

      const newUpdate =
        data.progressUpdate || data.progress || null;

      setComplaint((previous) => ({
        ...previous,
        status: data.status ?? status,
        updatedAt: new Date(),
        progressUpdates: [
          ...(previous.progressUpdates || []),
          ...(newUpdate ? [newUpdate] : []),
        ],
      }));

      setProgressMessage("");
      setSuccess("Complaint updated successfully!");
    } catch (error) {
      console.error(error);
      setError(error.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-[#1E3A5F]"></div>
          <p className="mt-4 text-sm font-medium text-gray-500">
            Loading complaint details...
          </p>
        </div>
      </div>
    );
  }

  if (error && !complaint) {
    return (
      <div className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-2xl">
          !
        </div>

        <h2 className="mt-4 text-xl font-bold text-gray-800">
          Unable to load complaint
        </h2>

        <p className="mt-2 text-sm text-red-600">{error}</p>

        <Link
          to="/authority/complaints"
          className="mt-6 inline-flex items-center rounded-xl bg-[#1E3A5F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#294D78]"
        >
          ← Back to complaints
        </Link>
      </div>
    );
  }

  if (!complaint) return null;

  const progressList = (complaint.progressUpdates || []).filter(Boolean);

  return (
    <div className="min-h-screen bg-[#F3F6FA] px-4 py-6 md:px-7 md:py-8">
      <div className="mx-auto max-w-7xl">

        {/* Breadcrumb */}
        <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
          <Link
            to="/authority/dashboard"
            className="font-medium text-gray-500 transition hover:text-[#1E3A5F]"
          >
            Authority Portal
          </Link>

          <span className="text-gray-400">/</span>

          <Link
            to="/authority/complaints"
            className="font-medium text-gray-500 transition hover:text-[#1E3A5F]"
          >
            All Complaints
          </Link>

          <span className="text-gray-400">/</span>

          <span className="font-semibold text-[#1E3A5F]">
            Complaint Details
          </span>
        </div>

        {/* Page Header */}
        <div className="mb-7 overflow-hidden rounded-2xl bg-[#1E3A5F] p-6 text-white shadow-md md:p-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-blue-200">
                Authority Portal
              </p>

              <h1 className="text-2xl font-bold md:text-3xl">
                Complaint Details
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100">
                Review complaint information, monitor progress, and
                provide status updates.
              </p>
            </div>

            <Link
              to="/authority/complaints"
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <span>←</span>
              Back to Complaints
            </Link>
          </div>
        </div>

        {/* Status Overview */}
        <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Current Complaint Status
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-3">
                <span className="text-lg font-bold text-[#1E3A5F]">
                  {complaint.title}
                </span>

                <span
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStatusStyle(
                    complaint.status
                  )}`}
                >
                  {complaint.status}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-blue-50 px-4 py-3">
              <p className="text-xs font-medium text-blue-500">
                Complaint Category
              </p>
              <p className="mt-1 font-semibold text-[#1E3A5F]">
                {complaint.category}
              </p>
            </div>
          </div>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-3">

          {/* Left Section */}
          <div className="space-y-6 lg:col-span-2">

            {/* Complaint Information */}
            <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
              <div className="border-b border-gray-100 px-6 py-5 md:px-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-lg">
                    📋
                  </div>

                  <div>
                    <h2 className="font-bold text-[#1E3A5F]">
                      Complaint Information
                    </h2>
                    <p className="mt-1 text-xs text-gray-400">
                      Details submitted by the citizen
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-7">
                <div className="mb-5 flex flex-wrap gap-2">
                  <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#1E3A5F]">
                    {complaint.category}
                  </span>

                  <span
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${getStatusStyle(
                      complaint.status
                    )}`}
                  >
                    {complaint.status}
                  </span>
                </div>

                <h2 className="text-xl font-bold leading-snug text-gray-800 md:text-2xl">
                  {complaint.title}
                </h2>

                <div className="mt-5">
                  <h3 className="mb-2 text-sm font-semibold text-gray-700">
                    Description
                  </h3>

                  <p className="whitespace-pre-line text-sm leading-7 text-gray-600">
                    {complaint.description}
                  </p>
                </div>

                {/* Details Grid */}
                <div className="mt-7 grid gap-4 border-t border-gray-100 pt-6 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#F3F6FA] p-4">
                    <p className="text-xs font-medium text-gray-400">
                      Location
                    </p>
                    <p className="mt-2 text-sm font-semibold text-gray-700">
                      📍 {complaint.location}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F3F6FA] p-4">
                    <p className="text-xs font-medium text-gray-400">
                      Citizen Email
                    </p>
                    <p className="mt-2 break-all text-sm font-semibold text-gray-700">
                      {complaint.userEmail || "Not available"}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F3F6FA] p-4 sm:col-span-2">
                    <p className="text-xs font-medium text-gray-400">
                      Submitted Date
                    </p>
                    <p className="mt-2 text-sm font-semibold text-gray-700">
                      {complaint.createdAt
                        ? new Date(
                            complaint.createdAt
                          ).toLocaleString()
                        : "N/A"}
                    </p>
                  </div>
                </div>

                {/* Attached Image */}
                {complaint.imageURL && (
                  <div className="mt-7 border-t border-gray-100 pt-6">
                    <h3 className="mb-4 font-semibold text-[#1E3A5F]">
                      Attached Image
                    </h3>

                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-2">
                      <img
                        src={complaint.imageURL}
                        alt="Complaint"
                        className="max-h-[450px] w-full rounded-lg object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Progress History */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-lg">
                  🕒
                </div>

                <div>
                  <h2 className="font-bold text-[#1E3A5F]">
                    Progress History
                  </h2>
                  <p className="mt-1 text-xs text-gray-400">
                    Previous actions and status updates
                  </p>
                </div>
              </div>

              {!progressList.length ? (
                <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 px-5 py-10 text-center">
                  <div className="text-3xl">📭</div>
                  <p className="mt-3 text-sm font-semibold text-gray-600">
                    No progress updates yet
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Updates will appear here when the authority takes action.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {[...progressList].reverse().map((update, index) => (
                    <div
                      key={`${update.updatedAt || index}-${index}`}
                      className="relative border-l-2 border-blue-100 pl-6"
                    >
                      <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-white bg-[#1E3A5F] ring-2 ring-blue-100"></span>

                      <div className="rounded-xl bg-[#F8FAFD] p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-semibold text-[#1E3A5F]">
                            {update.status}
                          </p>

                          <span
                            className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${getStatusStyle(
                              update.status
                            )}`}
                          >
                            {update.status}
                          </span>
                        </div>

                        <p className="mt-3 text-sm leading-6 text-gray-600">
                          {update.message}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-gray-100 pt-3 text-xs text-gray-400">
                          <span>
                            By: {update.updatedBy || "Authority"}
                          </span>

                          {update.updatedAt && (
                            <span>
                              {new Date(
                                update.updatedAt
                              ).toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* Right Section - Update Form */}
          <aside className="lg:sticky lg:top-6">
            <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
              <div className="bg-[#1E3A5F] px-6 py-5 text-white">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-lg">
                    ✏️
                  </div>

                  <div>
                    <h2 className="font-bold">Update Complaint</h2>
                    <p className="mt-1 text-xs text-blue-200">
                      Manage complaint progress
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                {error && (
                  <div className="mb-5 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                {success && (
                  <div className="mb-5 rounded-xl border border-green-100 bg-green-50 p-3 text-sm text-green-700">
                    ✓ {success}
                  </div>
                )}

                <form onSubmit={handleUpdate} className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Complaint Status
                    </label>

                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-[#1E3A5F] focus:ring-4 focus:ring-blue-50"
                    >
                      <option value="Submitted">Submitted</option>
                      <option value="Under Review">Under Review</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Progress Update
                    </label>

                    <textarea
                      value={progressMessage}
                      onChange={(e) =>
                        setProgressMessage(e.target.value)
                      }
                      rows="6"
                      placeholder="Write what action has been taken..."
                      className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm leading-6 text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#1E3A5F] focus:ring-4 focus:ring-blue-50"
                      required
                    />

                    <p className="mt-2 text-xs text-gray-400">
                      Provide a clear explanation of the action taken.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={updating}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E3A5F] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#294D78] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {updating ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"></span>
                        Updating...
                      </>
                    ) : (
                      <>
                        Update Complaint
                        <span>→</span>
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
                  <p className="text-xs font-semibold text-[#1E3A5F]">
                    Authority Reminder
                  </p>
                  <p className="mt-1 text-xs leading-5 text-blue-700">
                    Keep progress updates clear and informative so citizens
                    can understand the current situation.
                  </p>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetails;
