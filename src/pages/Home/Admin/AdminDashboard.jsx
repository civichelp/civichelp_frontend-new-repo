
import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

const AdminDashboard = () => {
  const { user } = useAuth();

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalComplaints: 0,
    pendingComplaints: 0,
    resolvedComplaints: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardStats = async () => {
      if (!user) return;

      try {
        setLoading(true);
        setError("");

        const token = await user.getIdToken();

        const response = await fetch(
          `${API_URL}/api/admin/dashboard-stats`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load dashboard statistics"
          );
        }

        setStats({
          totalUsers: data.totalUsers ?? 0,
          totalComplaints: data.totalComplaints ?? 0,
          pendingComplaints: data.pendingComplaints ?? 0,
          resolvedComplaints: data.resolvedComplaints ?? 0,
        });
      } catch (err) {
        console.error("Dashboard error:", err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, [user]);

  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      description: "Registered platform users",
      icon: "👥",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      accent: "bg-blue-500",
      numberColor: "text-blue-700",
    },
    {
      title: "Total Complaints",
      value: stats.totalComplaints,
      description: "All submitted complaints",
      icon: "📋",
      iconBg: "bg-violet-100",
      iconColor: "text-violet-600",
      accent: "bg-violet-500",
      numberColor: "text-violet-700",
    },
    {
      title: "Pending Complaints",
      value: stats.pendingComplaints,
      description: "Complaints awaiting completion",
      icon: "⏳",
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
      accent: "bg-amber-500",
      numberColor: "text-amber-700",
    },
    {
      title: "Resolved Complaints",
      value: stats.resolvedComplaints,
      description: "Successfully resolved complaints",
      icon: "✓",
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
      accent: "bg-emerald-500",
      numberColor: "text-emerald-700",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center rounded-3xl bg-slate-50">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="mt-5 text-sm font-semibold text-slate-500">
            Loading dashboard...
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
          Failed to load dashboard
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

      {/* Header */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-blue-950 to-blue-800 p-7 text-white shadow-lg sm:p-10 lg:p-12">
        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/5" />
        <div className="absolute -bottom-28 right-32 h-64 w-64 rounded-full bg-blue-400/10" />

        <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-semibold tracking-wider text-blue-100">
                CIVICHELP ADMINISTRATION
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Dashboard Overview
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100/80 sm:text-base">
              Welcome to your administration panel. Monitor platform
              activity, manage users and track community complaints
              from one place.
            </p>
          </div>

          <div className="flex w-fit items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 pr-7 backdrop-blur-sm sm:p-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-3xl">
              🛡️
            </div>
            <div>
              <p className="text-base font-bold">Administrator</p>
              <p className="mt-1 text-xs text-blue-100/70">
                Management Panel
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
              At a glance
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
              Platform Statistics
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              An overview of your platform's current performance.
            </p>
          </div>
          <span className="w-fit rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-500">
            Overall Statistics
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7"
            >
              <div className={`absolute left-0 top-0 h-1 w-full ${card.accent}`} />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    {card.title}
                  </p>
                  <h3 className={`mt-5 text-4xl font-extrabold tracking-tight ${card.numberColor}`}>
                    {card.value.toLocaleString()}
                  </h3>
                </div>

                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl transition-transform duration-300 group-hover:scale-110 ${card.iconBg} ${card.iconColor}`}>
                  {card.icon}
                </div>
              </div>

              <div className="mt-7 border-t border-slate-100 pt-5">
                <p className="text-xs leading-5 text-slate-500">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Complaint Overview */}
      <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-6 py-7 sm:px-9 sm:py-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-xl">
              📊
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Complaint Overview
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Track the progress of submitted complaints.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 p-6 sm:gap-8 sm:p-9 md:grid-cols-2">

          {/* Resolved */}
          <div className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50/70 to-white p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-xl font-bold text-emerald-600">
                  ✓
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">
                    Resolved
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Completed complaints
                  </p>
                </div>
              </div>

              <span className="text-2xl font-extrabold text-emerald-600">
                {stats.totalComplaints > 0
                  ? `${(
                      (stats.resolvedComplaints /
                        stats.totalComplaints) *
                      100
                    ).toFixed(1)}%`
                  : "0%"}
              </span>
            </div>

            <div className="mt-7 h-3 overflow-hidden rounded-full bg-emerald-100">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-700"
                style={{
                  width: `${
                    stats.totalComplaints > 0
                      ? (stats.resolvedComplaints /
                          stats.totalComplaints) *
                        100
                      : 0
                  }%`,
                }}
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-500">
                Resolution progress
              </span>
              <span className="font-bold text-slate-700">
                {stats.resolvedComplaints.toLocaleString()} /{" "}
                {stats.totalComplaints.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Pending */}
          <div className="rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50/70 to-white p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-xl">
                  ⏳
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">
                    Pending
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Awaiting completion
                  </p>
                </div>
              </div>

              <span className="text-2xl font-extrabold text-amber-600">
                {stats.totalComplaints > 0
                  ? `${(
                      (stats.pendingComplaints /
                        stats.totalComplaints) *
                      100
                    ).toFixed(1)}%`
                  : "0%"}
              </span>
            </div>

            <div className="mt-7 h-3 overflow-hidden rounded-full bg-amber-100">
              <div
                className="h-full rounded-full bg-amber-500 transition-all duration-700"
                style={{
                  width: `${
                    stats.totalComplaints > 0
                      ? (stats.pendingComplaints /
                          stats.totalComplaints) *
                        100
                      : 0
                  }%`,
                }}
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-500">
                Pending progress
              </span>
              <span className="font-bold text-slate-700">
                {stats.pendingComplaints.toLocaleString()} /{" "}
                {stats.totalComplaints.toLocaleString()}
              </span>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
