
import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

const ManageCategories = () => {
  const { user } = useAuth();

  const [categories, setCategories] = useState([]);
  const [categoryName, setCategoryName] = useState("");

  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Get Firebase Token
  const getToken = async () => {
    if (!user) {
      throw new Error("Please login again.");
    }

    return await user.getIdToken();
  };

  // Load Categories
  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError("");

      const token = await getToken();

      const response = await fetch(
        `${API_URL}/api/admin/categories`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load categories");
      }

      setCategories(data.categories || []);
    } catch (err) {
      console.error("Fetch categories error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchCategories();
    }
  }, [user]);

  // Add Category
  const handleAddCategory = async (e) => {
    e.preventDefault();

    const cleanName = categoryName.trim();

    if (!cleanName) {
      setError("Please enter a category name.");
      return;
    }

    try {
      setAdding(true);
      setError("");
      setSuccess("");

      const token = await getToken();

      const response = await fetch(
        `${API_URL}/api/admin/categories`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: cleanName,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add category");
      }

      setCategoryName("");
      setSuccess(data.message || "Category added successfully.");

      await fetchCategories();
    } catch (err) {
      console.error("Add category error:", err);
      setError(err.message || "Failed to add category.");
    } finally {
      setAdding(false);
    }
  };

  // Delete Category
  const handleDeleteCategory = async (id, name) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${name}" category?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError("");
      setSuccess("");

      const token = await getToken();

      const response = await fetch(
        `${API_URL}/api/admin/categories/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete category");
      }

      setCategories((prev) =>
        prev.filter((category) => category._id !== id)
      );

      setSuccess(data.message || "Category deleted successfully.");
    } catch (err) {
      console.error("Delete category error:", err);
      setError(err.message || "Failed to delete category.");
    } finally {
      setDeletingId(null);
    }
  };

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
              Manage Categories
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100/80 sm:text-base">
              Organize and manage complaint categories for CivicHelp.
              Create new categories to help citizens submit complaints
              under the correct section.
            </p>
          </div>

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl backdrop-blur-sm">
            📁
          </div>
        </div>
      </section>

      {/* Messages */}
      {error && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-5 text-sm text-red-700">
          <span className="text-lg">⚠️</span>
          <div>
            <p className="font-bold">Something went wrong</p>
            <p className="mt-1">{error}</p>
          </div>
        </div>
      )}

      {success && (
        <div className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-5 text-sm text-emerald-700">
          <span className="text-lg">✓</span>
          <div>
            <p className="font-bold">Success</p>
            <p className="mt-1">{success}</p>
          </div>
        </div>
      )}

      {/* Category Statistics */}
      <section>
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
            Category Information
          </p>

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Category Statistics
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Overview of your complaint category management.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

          {/* Total Categories */}
          <div className="relative overflow-hidden rounded-3xl border border-blue-100 bg-white p-7 shadow-sm transition hover:shadow-md sm:p-9">
            <div className="absolute right-0 top-0 h-full w-2 bg-blue-500" />

            <div className="flex items-center justify-between gap-5">
              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Total Categories
                </p>

                <p className="mt-4 text-4xl font-extrabold tracking-tight text-blue-700 sm:text-5xl">
                  {categories.length.toLocaleString()}
                </p>

                <p className="mt-3 text-xs text-slate-400">
                  Available complaint categories
                </p>
              </div>

              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-3xl sm:h-20 sm:w-20 sm:text-4xl">
                📁
              </div>
            </div>
          </div>

          {/* Management Status */}
          <div className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-white p-7 shadow-sm transition hover:shadow-md sm:p-9">
            <div className="absolute right-0 top-0 h-full w-2 bg-emerald-500" />

            <div className="flex items-center justify-between gap-5">
              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Category Management
                </p>

                <p className="mt-4 text-3xl font-extrabold tracking-tight text-emerald-600 sm:text-4xl">
                  Active
                </p>

                <p className="mt-3 text-xs text-slate-400">
                  Manage available complaint categories
                </p>
              </div>

              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-3xl sm:h-20 sm:w-20 sm:text-4xl">
                ✓
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Add New Category */}
      <section className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-9">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
            ➕
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Add New Category
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Create a category citizens can select when submitting complaints.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleAddCategory}
          className="mt-7 flex flex-col gap-4 sm:flex-row"
        >
          <input
            type="text"
            value={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
            placeholder="Enter category name"
            maxLength={60}
            className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
          />

          <button
            type="submit"
            disabled={adding || !categoryName.trim()}
            className="rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
          >
            {adding ? "Adding..." : "+ Add Category"}
          </button>
        </form>

        <p className="mt-4 text-xs text-slate-400">
          Maximum category name length: 60 characters.
        </p>
      </section>

      {/* Categories List */}
      <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-6 py-7 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              All Categories
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage all available complaint categories.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchCategories}
            disabled={loading}
            className="w-fit rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Loading..." : "↻ Refresh"}
          </button>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center px-6 py-16">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
            <p className="mt-5 text-sm font-medium text-slate-500">
              Loading categories...
            </p>
          </div>
        ) : categories.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-3xl">
              📁
            </div>

            <h3 className="mt-5 font-bold text-slate-700">
              No Categories Found
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">
              You haven't created any complaint categories yet.
              Add your first category using the form above.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-slate-50/80 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-7 py-5 font-bold">#</th>
                  <th className="px-7 py-5 font-bold">Category Name</th>
                  <th className="px-7 py-5 font-bold">Created Date</th>
                  <th className="px-7 py-5 text-right font-bold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {categories.map((category, index) => (
                  <tr
                    key={category._id}
                    className="transition-colors duration-200 hover:bg-blue-50/40"
                  >
                    <td className="px-7 py-5 text-sm font-medium text-slate-400">
                      {index + 1}
                    </td>

                    <td className="px-7 py-5">
                      <div className="flex items-center gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl">
                          📁
                        </div>

                        <span className="text-sm font-semibold text-slate-800">
                          {category.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-7 py-5 text-sm font-medium text-slate-500">
                      {category.createdAt
                        ? new Date(category.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>

                    <td className="px-7 py-5 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          handleDeleteCategory(
                            category._id,
                            category.name
                          )
                        }
                        disabled={deletingId === category._id}
                        className="rounded-xl border border-red-100 bg-red-50 px-5 py-2.5 text-xs font-bold text-red-600 transition hover:border-red-200 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {deletingId === category._id
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && categories.length > 0 && (
          <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-4 sm:px-8">
            <p className="text-xs font-medium text-slate-500">
              Showing {categories.length} categories
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default ManageCategories;
