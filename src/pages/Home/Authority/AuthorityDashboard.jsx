
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

const DEFAULT_STATISTICS = {
  total: 0,
  submitted: 0,
  underReview: 0,
  inProgress: 0,
  resolved: 0,
  rejected: 0,
};

const AuthorityDashboard = () => {
  const { user } = useAuth();

  const [statistics, setStatistics] = useState(DEFAULT_STATISTICS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchDashboard = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const token = await user.getIdToken();

        const response = await fetch(
          `${API_URL}/api/authority/dashboard`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data?.message || "Failed to load dashboard"
          );
        }

        const stats =
          data?.stats ?? data?.statistics ?? data?.data?.stats ?? {};

        setStatistics({
          total: Number(stats.total) || 0,
          submitted: Number(stats.submitted) || 0,
          underReview: Number(stats.underReview) || 0,
          inProgress: Number(stats.inProgress) || 0,
          resolved: Number(stats.resolved) || 0,
          rejected: Number(stats.rejected) || 0,
        });
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error(err);
        setError(err.message || "Failed to load dashboard");
        setStatistics(DEFAULT_STATISTICS);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchDashboard();

    return () => controller.abort();
  }, [user]);

  const cards = [
    {
      title: "Total Complaints",
      value: statistics.total,
      icon: "▤",
      color: "text-[#1E3A5F]",
      bg: "bg-blue-50",
      border: "border-blue-100",
      dot: "bg-[#1E3A5F]",
    },
    {
      title: "Submitted",
      value: statistics.submitted,
      icon: "↗",
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-100",
      dot: "bg-amber-500",
    },
    {
      title: "Under Review",
      value: statistics.underReview,
      icon: "⌕",
      color: "text-purple-600",
      bg: "bg-purple-50",
      border: "border-purple-100",
      dot: "bg-purple-500",
    },
    {
      title: "In Progress",
      value: statistics.inProgress,
      icon: "↻",
      color: "text-orange-600",
      bg: "bg-orange-50",
      border: "border-orange-100",
      dot: "bg-orange-500",
    },
    {
      title: "Resolved",
      value: statistics.resolved,
      icon: "✓",
      color: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-100",
      dot: "bg-green-500",
    },
    {
      title: "Rejected",
      value: statistics.rejected,
      icon: "×",
      color: "text-red-600",
      bg: "bg-red-50",
      border: "border-red-100",
      dot: "bg-red-500",
    },
  ];

  if (loading) {
    return (
      <div className="min-h-[70vh] bg-[#F3F6FA] flex items-center justify-center">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-[#1E3A5F]"></span>
          <p className="mt-4 text-sm font-medium text-gray-500">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F3F6FA] px-4 py-6 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#59718D] mb-2">
              CivicHelp / Authority Portal
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1E3A5F]">
              Dashboard Overview
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              Manage public complaints and monitor service progress.
            </p>
          </div>

          <Link
            to="/authority/complaints"
            className="inline-flex items-center justify-center gap-2 bg-[#1E3A5F] hover:bg-[#294D78] text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-sm transition duration-200"
          >
            View All Complaints
            <span className="text-lg">→</span>
          </Link>
        </div>

        {/* Welcome Panel */}
        <div className="relative overflow-hidden bg-[#1E3A5F] rounded-2xl mb-8 shadow-lg shadow-[#1E3A5F]/10">
          <div className="absolute -right-12 -top-24 w-72 h-72 rounded-full border-[35px] border-white/5"></div>
          <div className="absolute right-32 -bottom-32 w-64 h-64 rounded-full border-[30px] border-white/5"></div>

          <div className="relative z-10 p-6 sm:p-9 lg:p-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-3 py-1.5 mb-5">
                <span className="w-2 h-2 rounded-full bg-green-400"></span>
                <span className="text-xs font-semibold text-blue-100">
                  AUTHORITY CONTROL PANEL
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                Welcome to your
                <span className="block text-blue-200">
                  Authority Dashboard
                </span>
              </h2>

              <p className="text-sm sm:text-base text-blue-100/90 mt-4 leading-relaxed max-w-xl">
                Oversee reported public issues, review citizen submissions,
                and keep track of complaints throughout their resolution process.
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-7">
                <Link
                  to="/authority/complaints"
                  className="inline-flex items-center gap-2 bg-white text-[#1E3A5F] hover:bg-blue-50 px-5 py-3 rounded-lg font-bold text-sm transition"
                >
                  Manage Complaints
                  <span>→</span>
                </Link>

                <span className="text-xs text-blue-200">
                  Public Complaint Management System
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Statistics Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5">
          <div>
            <h2 className="text-xl font-bold text-[#1E3A5F]">
              Complaint Statistics
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              An overview of all complaints by their current status.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            Dashboard Summary
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {cards.map((card) => (
            <div
              key={card.title}
              className="group bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {card.title}
                  </p>

                  <h3 className="text-3xl font-bold text-[#1E3A5F] mt-4 tabular-nums">
                    {card.value}
                  </h3>
                </div>

                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl font-bold ${card.bg} ${card.color}`}
                >
                  {card.icon}
                </div>
              </div>

              <div className={`mt-5 pt-4 border-t ${card.border} flex items-center gap-2`}>
                <span className={`w-2 h-2 rounded-full ${card.dot}`}></span>
                <span className="text-xs text-gray-400 font-medium">
                  Complaint records
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Management Section */}
        <div className="mt-9">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-[#1E3A5F]">
              Complaint Management
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Access the tools required to handle citizen reports.
            </p>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
            <div className="grid md:grid-cols-[1fr_auto] items-center gap-6 p-6 sm:p-8">

              <div className="flex items-start gap-4">
                <div className="hidden sm:flex w-14 h-14 shrink-0 items-center justify-center rounded-xl bg-[#EDF2F8] text-[#1E3A5F]">
                  <svg
                    className="w-7 h-7"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.7"
                      d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"
                    />
                  </svg>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#1E3A5F]">
                    Review and Process Complaints
                  </h3>

                  <p className="text-sm text-gray-500 mt-2 leading-relaxed max-w-2xl">
                    View submitted reports, inspect attached images,
                    review complaint details, update their status, and
                    provide progress information to citizens.
                  </p>
                </div>
              </div>

              <Link
                to="/authority/complaints"
                className="inline-flex items-center justify-center gap-3 bg-[#1E3A5F] hover:bg-[#294D78] text-white px-6 py-3.5 rounded-xl text-sm font-semibold transition duration-200"
              >
                Open Complaint List
                <span className="text-lg">→</span>
              </Link>

            </div>

            <div className="border-t border-gray-100 bg-[#FAFBFD] px-6 sm:px-8 py-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-gray-500">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                  Review submissions
                </span>

                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  Update progress
                </span>

                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  Track resolutions
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-7 text-center">
          <p className="text-xs text-gray-400">
            CivicHelp · Public Problem Reporting and Management Platform
          </p>
        </div>

      </div>
    </div>
  );
};

export default AuthorityDashboard;
