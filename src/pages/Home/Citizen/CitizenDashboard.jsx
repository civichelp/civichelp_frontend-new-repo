
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

const CitizenDashboard = () => {
  const { user, userProfile } = useAuth();

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ================= FETCH COMPLAINTS =================

  useEffect(() => {
    const fetchComplaints = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const token = await user.getIdToken();

        const response = await fetch(
          `${API_URL}/api/complaints/my`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load complaints"
          );
        }

        setComplaints(data.complaints || []);
      } catch (err) {
        console.error("Dashboard error:", err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, [user]);

  // ================= USER INFORMATION =================

  const citizenName =
    userProfile?.name ||
    user?.displayName ||
    user?.email?.split("@")[0] ||
    "Citizen";

  const citizenPhoto =
    userProfile?.photoURL || user?.photoURL;

  // ================= DASHBOARD STATISTICS =================

  const totalComplaints = complaints.length;

  const pendingComplaints = complaints.filter(
    (item) =>
      item.status?.toLowerCase() === "submitted" ||
      item.status?.toLowerCase() === "pending"
  ).length;

  const inProgressComplaints = complaints.filter(
    (item) =>
      item.status?.toLowerCase() === "in progress"
  ).length;

  const resolvedComplaints = complaints.filter(
    (item) =>
      item.status?.toLowerCase() === "resolved"
  ).length;

  // ================= STATUS STYLE =================

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "submitted":
      case "pending":
        return "bg-amber-50 text-amber-700 border-amber-200";

      case "in progress":
        return "bg-blue-50 text-blue-700 border-blue-200";

      case "resolved":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";

      case "rejected":
        return "bg-rose-50 text-rose-700 border-rose-200";

      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  // ================= DATE FORMAT =================

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // ================= STAT CARDS =================

  const stats = [
    {
      title: "Total Reports",
      value: totalComplaints,
      icon: "📋",
      color: "text-[#1E3A5F]",
      iconBg: "bg-blue-50",
    },
    {
      title: "Pending",
      value: pendingComplaints,
      icon: "◷",
      color: "text-amber-600",
      iconBg: "bg-amber-50",
    },
    {
      title: "In Progress",
      value: inProgressComplaints,
      icon: "↗",
      color: "text-blue-600",
      iconBg: "bg-blue-50",
    },
    {
      title: "Resolved",
      value: resolvedComplaints,
      icon: "✓",
      color: "text-emerald-600",
      iconBg: "bg-emerald-50",
    },
  ];

  // ================= LOADING =================

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F3F6FA]">
        <div className="text-center">
          <div className="mx-auto h-11 w-11 animate-spin rounded-full border-4 border-slate-200 border-t-[#1E3A5F]" />

          <p className="mt-4 text-sm font-medium text-slate-500">
            Preparing your dashboard...
          </p>
        </div>
      </div>
    );
  }

  // ================= MAIN DASHBOARD =================

  return (
    <div className="min-h-screen bg-[#F3F6FA] px-4 py-7 sm:px-7 lg:px-10 lg:py-9">

      <div className="mx-auto max-w-7xl space-y-8">

        {/* Top Welcome Section */}

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_0.8fr]">

          <div className="relative overflow-hidden rounded-3xl bg-[#1E3A5F] p-7 text-white shadow-sm sm:p-10">

            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[35px] border-white/[0.05]" />

            <div className="absolute -bottom-24 right-28 h-56 w-56 rounded-full bg-blue-300/10 blur-2xl" />

            <div className="relative z-10">

              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
                <span className="h-2 w-2 rounded-full bg-blue-300" />
                CivicHelp Citizen Portal
              </div>

              <h1 className="mt-7 max-w-xl text-3xl font-bold leading-tight sm:text-4xl">
                Hello, {citizenName}!
                <br />
                <span className="text-blue-200">
                  Your voice matters.
                </span>
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-7 text-blue-100 sm:text-base">
                Welcome to your personal dashboard. Report
                problems, follow their progress, and help
                improve your community.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">

                <Link
                  to="/citizen/submit-complaint"
                  className="inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#1E3A5F] transition hover:bg-blue-50"
                >
                  <span className="text-xl">+</span>
                  Report a Problem
                </Link>

                <Link
                  to="/citizen/my-complaints"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Track Reports
                  <span>→</span>
                </Link>

              </div>

            </div>
          </div>

          {/* Profile Card */}

          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-8">

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1E3A5F]">
                Your Profile
              </p>

              <div className="mt-7 flex items-center gap-4">

                {citizenPhoto ? (
                  <img
                    src={citizenPhoto}
                    alt="Profile"
                    className="h-16 w-16 rounded-2xl border border-slate-100 object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-2xl font-bold text-[#1E3A5F]">
                    {citizenName.charAt(0).toUpperCase()}
                  </div>
                )}

                <div className="min-w-0">
                  <h2 className="truncate text-lg font-bold text-slate-800">
                    {citizenName}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Citizen Account
                  </p>
                </div>

              </div>
            </div>

            <div className="mt-8 border-t border-slate-100 pt-6">
              <p className="text-sm text-slate-500">
                Your participation helps create a better
                and safer community.
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#1E3A5F]">
                <span className="text-lg">✦</span>
                Community Contributor
              </div>
            </div>

          </div>
        </section>

        {/* Error Message */}

        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-sm font-medium text-rose-700">
            {error}
          </div>
        )}

        {/* Statistics */}

        <section>

          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1E3A5F]">
                Dashboard Overview
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#1E3A5F]">
                Your Report Summary
              </h2>
            </div>

            <p className="text-sm text-slate-500">
              An overview of your complaint activity
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

            {stats.map((stat, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-7"
              >

                <div className="flex items-center justify-between gap-2">

                  <p className="text-xs font-medium text-slate-500 sm:text-sm">
                    {stat.title}
                  </p>

                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${stat.iconBg} text-xl ${stat.color}`}>
                    {stat.icon}
                  </div>

                </div>

                <h3 className={`mt-5 text-3xl font-bold sm:text-4xl ${stat.color}`}>
                  {stat.value}
                </h3>

              </div>
            ))}

          </div>
        </section>

        {/* Quick Actions */}

        <section>

          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1E3A5F]">
              Shortcuts
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#1E3A5F]">
              What would you like to do?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <Link
              to="/citizen/submit-complaint"
              className="group flex items-center gap-5 rounded-2xl border border-blue-200 bg-blue-50 p-6 transition hover:border-blue-300 hover:bg-blue-100 sm:p-8"
            >

              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#1E3A5F] text-3xl text-white shadow-sm">
                +
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-bold text-[#1E3A5F]">
                  Submit a Complaint
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Notice a public problem? Let the authorities know.
                </p>
              </div>

              <span className="text-2xl text-[#1E3A5F] transition group-hover:translate-x-1">
                →
              </span>

            </Link>

            <Link
              to="/citizen/my-complaints"
              className="group flex items-center gap-5 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-md sm:p-8"
            >

              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#1E3A5F] text-3xl text-white">
                📂
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-bold text-[#1E3A5F]">
                  My Complaints
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Check the latest updates on your reports.
                </p>
              </div>

              <span className="text-2xl text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#1E3A5F]">
                →
              </span>

            </Link>

          </div>
        </section>

        {/* Recent Complaints */}

        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-6 py-6 sm:flex-row sm:items-center sm:px-8">

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1E3A5F]">
                Recent Activity
              </p>

              <h2 className="mt-2 text-xl font-bold text-[#1E3A5F] sm:text-2xl">
                Latest Reports
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Your most recently submitted complaints.
              </p>
            </div>

            <Link
              to="/citizen/my-complaints"
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-[#1E3A5F] transition hover:border-[#1E3A5F] hover:bg-blue-50"
            >
              See All Reports
              <span>→</span>
            </Link>

          </div>

          {complaints.length === 0 ? (

            <div className="px-6 py-16 text-center sm:py-20">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-4xl">
                📋
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#1E3A5F]">
                Nothing to show yet
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
                You haven't submitted any complaints.
                Start by reporting a problem in your community.
              </p>

              <Link
                to="/citizen/submit-complaint"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#1E3A5F] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#294D78]"
              >
                <span className="text-lg">+</span>
                Submit Your First Complaint
              </Link>

            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[750px] text-left">

                <thead className="bg-[#F3F6FA] text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-7 py-5 font-semibold">
                      Complaint Details
                    </th>

                    <th className="px-7 py-5 font-semibold">
                      Category
                    </th>

                    <th className="px-7 py-5 font-semibold">
                      Submitted On
                    </th>

                    <th className="px-7 py-5 font-semibold">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                  {complaints.slice(0, 5).map((item) => (

                    <tr
                      key={item._id}
                      className="transition hover:bg-blue-50/40"
                    >

                      <td className="px-7 py-6">
                        <p className="font-semibold text-[#1E3A5F]">
                          {item.title}
                        </p>

                        <p className="mt-2 max-w-xs truncate text-xs text-slate-400">
                          📍 {item.location}
                        </p>
                      </td>

                      <td className="px-7 py-6 text-sm text-slate-600">
                        {item.category}
                      </td>

                      <td className="whitespace-nowrap px-7 py-6 text-sm text-slate-500">
                        {formatDate(item.createdAt)}
                      </td>

                      <td className="px-7 py-6">
                        <span
                          className={`inline-flex whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-semibold ${getStatusStyle(item.status)}`}
                        >
                          {item.status}
                        </span>
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </section>

        {/* Footer */}

        <footer className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-7 text-center sm:flex-row sm:text-left">

          <p className="text-sm font-semibold text-[#1E3A5F]">
            CivicHelp
            <span className="ml-2 font-normal text-slate-400">
              Making communities better together.
            </span>
          </p>

          <p className="text-xs text-slate-400">
            Your voice. Your community. Your impact.
          </p>

        </footer>

      </div>
    </div>
  );
};

export default CitizenDashboard;
