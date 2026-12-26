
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

const UpdateComplaint = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [complaint, setComplaint] = useState(null);
  const [status, setStatus] = useState("Submitted");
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
      } catch (err) {
        setError(err.message);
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

      setComplaint((prev) => ({
        ...prev,
        status: data.status,
        updatedAt: new Date(),
        progressUpdates: [
          ...(prev.progressUpdates || []),
          data.progress,
        ],
      }));

      setProgressMessage("");
      setSuccess("Complaint updated successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#F3F6FA]">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-[#1E3A5F]"></div>
          <p className="mt-4 text-sm font-medium text-gray-500">
            Loading complaint...
          </p>
        </div>
      </div>
    );
  }

  if (!complaint) {
    return (
      <div className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-2xl text-red-600">
          !
        </div>

        <h2 className="mt-4 text-xl font-bold text-gray-800">
          Complaint Not Found
        </h2>

        <p className="mt-2 text-sm text-red-600">
          {error || "Complaint not found"}
        </p>

        <Link
          to="/authority/complaints"
          className="mt-6 inline-flex rounded-xl bg-[#1E3A5F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#294D78]"
        >
          ← Back to Complaints
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F6FA] px-4 py-6 md:px-7 md:py-8">
      <div className="mx-auto max-w-5xl">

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

          <Link
            to={`/authority/complaints/${id}`}
            className="font-medium text-gray-500 transition hover:text-[#1E3A5F]"
          >
            Complaint Details
          </Link>

          <span className="text-gray-400">/</span>

          <span className="font-semibold text-[#1E3A5F]">
            Update
          </span>
        </div>

        {/* Header */}
        <div className="mb-7 overflow-hidden rounded-2xl bg-[#1E3A5F] p-6 text-white shadow-md md:p-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-blue-200">
                Authority Portal
              </p>

              <h1 className="text-2xl font-bold md:text-3xl">
                Update Complaint
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100">
                Change the complaint status and provide information
                about the actions taken.
              </p>
            </div>

            <Link
              to={`/authority/complaints/${id}`}
              className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              ← Back to Details
            </Link>
          </div>
        </div>

        {/* Complaint Summary */}
        <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Complaint Information
              </p>

              <h2 className="mt-2 text-xl font-bold text-[#1E3A5F]">
                {complaint.title}
              </h2>
            </div>

            <span
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${getStatusStyle(
                complaint.status
              )}`}
            >
              {complaint.status}
            </span>
          </div>

          <p className="text-sm leading-7 text-gray-600">
            {complaint.description}
          </p>

          <div className="mt-6 grid gap-4 border-t border-gray-100 pt-5 sm:grid-cols-2">
            <div className="rounded-xl bg-[#F3F6FA] p-4">
              <p className="text-xs font-medium text-gray-400">
                Category
              </p>
              <p className="mt-2 text-sm font-semibold text-gray-700">
                {complaint.category}
              </p>
            </div>

            <div className="rounded-xl bg-[#F3F6FA] p-4">
              <p className="text-xs font-medium text-gray-400">
                Location
              </p>
              <p className="mt-2 text-sm font-semibold text-gray-700">
                📍 {complaint.location}
              </p>
            </div>
          </div>
        </div>

        {/* Update Form */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-6 py-5 md:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-lg">
                ✏️
              </div>

              <div>
                <h2 className="font-bold text-[#1E3A5F]">
                  Complaint Status & Progress
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Enter the latest complaint information below.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-7">
            {error && (
              <div className="mb-5 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
                {error}
              </div>
            )}

            {success && (
              <div className="mb-5 rounded-xl border border-green-100 bg-green-50 p-4 text-sm text-green-700">
                ✓ {success}
              </div>
            )}

            <form onSubmit={handleUpdate} className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Update Status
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

                <p className="mt-2 text-xs text-gray-400">
                  Select the current status of this complaint.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Progress / Resolution Information
                </label>

                <textarea
                  value={progressMessage}
                  onChange={(e) =>
                    setProgressMessage(e.target.value)
                  }
                  rows={6}
                  placeholder="Describe the actions taken..."
                  className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm leading-6 text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#1E3A5F] focus:ring-4 focus:ring-blue-50"
                  required
                />

                <p className="mt-2 text-xs text-gray-400">
                  Explain what action has been taken or what progress
                  has been made.
                </p>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <Link
                  to={`/authority/complaints/${id}`}
                  className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  disabled={updating}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E3A5F] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#294D78] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {updating ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"></span>
                      Updating...
                    </>
                  ) : (
                    <>
                      Save Update
                      <span>→</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Reminder */}
        <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <div className="flex items-start gap-3">
            <span className="text-xl">ℹ️</span>

            <div>
              <h3 className="text-sm font-bold text-[#1E3A5F]">
                Important Reminder
              </h3>

              <p className="mt-1 text-sm leading-6 text-blue-700">
                Make sure your progress information is accurate and
                understandable. Citizens will be able to see the
                updates you provide.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default UpdateComplaint;
