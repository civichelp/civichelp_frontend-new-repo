
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

const isValidImageURL = (value) => {
  if (typeof value !== "string" || !value.trim()) {
    return false;
  }

  try {
    const parsedURL = new URL(value.trim());

    return (
      parsedURL.protocol === "https:" &&
      Boolean(parsedURL.hostname) &&
      !parsedURL.username &&
      !parsedURL.password
    );
  } catch {
    return false;
  }
};

const SubmitComplaint = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    location: "",
    description: "",
    imageURL: "",
  });

  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoryError, setCategoryError] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch categories from backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setCategoriesLoading(true);
        setCategoryError("");

        const response = await fetch(`${API_URL}/api/categories`);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to load categories."
          );
        }

        setCategories(data.categories || []);
      } catch (err) {
        console.error("Category loading error:", err);
        setCategoryError(
          err.message || "Failed to load categories."
        );
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");
    setSuccess("");

    if (!user) {
      setError("Please login first.");
      return;
    }

    const {
      title,
      category,
      location,
      description,
      imageURL,
    } = formData;

    if (
      !title.trim() ||
      !category ||
      !location.trim() ||
      !description.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    const cleanImageURL = imageURL.trim();

    if (cleanImageURL && !isValidImageURL(cleanImageURL)) {
      setError("Please enter a valid HTTPS image URL.");
      return;
    }

    try {
      setLoading(true);

      const token = await user.getIdToken();

      const response = await fetch(
        `${API_URL}/api/complaints`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title: title.trim(),
            category,
            location: location.trim(),
            description: description.trim(),
            imageURL: cleanImageURL,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to submit complaint."
        );
      }

      setSuccess("Complaint submitted successfully!");

      setFormData({
        title: "",
        category: "",
        location: "",
        description: "",
        imageURL: "",
      });

      setTimeout(() => {
        navigate("/citizen/my-complaints");
      }, 1200);
    } catch (err) {
      console.error("Complaint submission error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#1E3A5F] focus:bg-white focus:ring-4 focus:ring-blue-900/10";

  const labelStyle =
    "mb-2.5 block text-sm font-semibold text-slate-700";

  return (
    <div className="min-h-screen bg-[#F3F6FA] px-4 py-8 sm:px-7 lg:px-10 lg:py-10">

      <div className="mx-auto max-w-5xl">

        {/* Page Header */}

        <div className="relative mb-8 overflow-hidden rounded-3xl bg-[#1E3A5F] px-7 py-9 text-white shadow-sm sm:px-10 sm:py-11">

          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/[0.05]" />

          <div className="absolute -bottom-28 right-40 h-56 w-56 rounded-full bg-blue-300/10 blur-3xl" />

          <div className="relative z-10">

            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
              <span className="h-2 w-2 rounded-full bg-blue-300" />
              CivicHelp Citizen Portal
            </div>

            <h1 className="mt-6 text-3xl font-bold sm:text-4xl">
              Submit a Complaint
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
              Report a public problem in your area. Provide
              accurate information so the authority can
              review your complaint and take action.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-xs font-medium text-blue-100 sm:text-sm">
              <span className="rounded-lg border border-white/20 bg-white/10 px-4 py-2">
                Report a Problem
              </span>

              <span className="text-blue-300">→</span>

              <span className="rounded-lg border border-white/20 bg-white/10 px-4 py-2">
                Authority Review
              </span>

              <span className="text-blue-300">→</span>

              <span className="rounded-lg border border-white/20 bg-white/10 px-4 py-2">
                Resolution
              </span>
            </div>

          </div>
        </div>

        {/* Form Section */}

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

          {/* Form Heading */}

          <div className="border-b border-slate-100 px-6 py-6 sm:px-9 sm:py-7">

            <div className="flex items-start gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-[#1E3A5F]">
                📋
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#1E3A5F]">
                  Complaint Information
                </h2>

                <p className="mt-1.5 text-sm text-slate-500">
                  Fill in the details below to submit your report.
                </p>
              </div>

            </div>

            <p className="mt-5 text-xs text-slate-400">
              Fields marked with <span className="font-bold text-rose-500">*</span> are required.
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-7 p-6 sm:p-9"
          >

            {/* Error Message */}

            {error && (
              <div className="flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <span className="text-lg">⚠</span>

                <div>
                  <strong>Submission Failed</strong>
                  <p className="mt-1 break-words">{error}</p>
                </div>
              </div>
            )}

            {/* Success Message */}

            {success && (
              <div className="flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
                <span className="text-lg">✓</span>
                {success}
              </div>
            )}

            {/* Title and Category */}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              <div>
                <label className={labelStyle}>
                  Complaint Title <span className="text-rose-500">*</span>
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter complaint title"
                  maxLength={150}
                  required
                  className={inputStyle}
                />

                <p className="mt-2 text-xs text-slate-400">
                  Give your complaint a short and clear title.
                </p>
              </div>

              {/* Dynamic Category */}

              <div>
                <label className={labelStyle}>
                  Category <span className="text-rose-500">*</span>
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  disabled={categoriesLoading || categories.length === 0}
                  className={`${inputStyle} bg-white disabled:cursor-not-allowed disabled:bg-slate-100`}
                >
                  <option value="">
                    {categoriesLoading
                      ? "Loading categories..."
                      : categories.length === 0
                      ? "No categories available"
                      : "Select a category"}
                  </option>

                  {categories.map((item) => (
                    <option key={item._id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>

                {categoryError && (
                  <p className="mt-2 text-sm text-red-600">
                    {categoryError}
                  </p>
                )}

                {!categoriesLoading &&
                  !categoryError &&
                  categories.length === 0 && (
                    <p className="mt-2 text-sm text-slate-500">
                      No categories have been added by Admin yet.
                    </p>
                  )}
              </div>

            </div>

            {/* Location */}

            <div>
              <label className={labelStyle}>
                Problem Location <span className="text-rose-500">*</span>
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg">
                  📍
                </span>

                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Enter the location of the problem"
                  maxLength={300}
                  required
                  className={`${inputStyle} pl-12`}
                />
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Provide a specific location so the authority can find the problem.
              </p>
            </div>

            {/* Description */}

            <div>
              <label className={labelStyle}>
                Description <span className="text-rose-500">*</span>
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the problem in detail..."
                rows={6}
                maxLength={3000}
                required
                className={`${inputStyle} resize-y`}
              />

              <p className="mt-2 text-xs text-slate-400">
                Explain what happened and why it needs attention.
              </p>
            </div>

            {/* Image URL */}

            <div>
              <label className={labelStyle}>
                Complaint Image URL
                <span className="ml-2 text-xs font-normal text-slate-400">
                  (Optional)
                </span>
              </label>

              <input
                type="url"
                name="imageURL"
                value={formData.imageURL}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
                className={inputStyle}
              />

              <p className="mt-2 text-xs text-slate-400">
                Paste any valid HTTPS image link (ImgBB or other hosts).
              </p>

              {formData.imageURL.trim() && (
                <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">

                  <p className="mb-3 text-sm font-semibold text-[#1E3A5F]">
                    Image Preview
                  </p>

                  <img
                    src={formData.imageURL.trim()}
                    alt="Complaint preview"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    onLoad={(e) => {
                      e.currentTarget.style.display = "block";
                    }}
                    className="max-h-72 w-full rounded-xl bg-slate-100 object-contain"
                  />

                </div>
              )}
            </div>

            {/* Submit Button */}

            <div className="border-t border-slate-100 pt-6">

              <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">

                <p className="text-xs leading-6 text-slate-400">
                  Please check your information before submitting.
                </p>

                <button
                  type="submit"
                  disabled={loading || categoriesLoading || categories.length === 0}
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#1E3A5F] px-8 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#294D78] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Complaint
                      <span className="text-lg">→</span>
                    </>
                  )}
                </button>

              </div>

            </div>

          </form>
        </div>

        {/* Bottom Note */}

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">

          <span className="text-xl">ℹ️</span>

          <p className="text-sm leading-6 text-slate-600">
            Your complaint will be sent to the system for review.
            You can track its status and updates from the My Complaints page.
          </p>

        </div>

        {/* Footer */}

        <footer className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-center sm:flex-row sm:text-left">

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

export default SubmitComplaint;
