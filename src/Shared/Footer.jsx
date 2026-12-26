
import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#071B32] text-slate-300">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-16 lg:px-10">

        {/* Main Footer */}
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-3">

          {/* BRAND - Same as Navbar */}
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3">

              <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-[#102A43] text-white shadow-lg shadow-blue-900/15">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-7 w-7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 10h6M12 7v6"
                    strokeLinecap="round"
                  />
                </svg>

                <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#071B32] bg-blue-500" />
              </div>

              <div>
                <h2 className="text-[23px] font-extrabold leading-none tracking-tight text-white">
                  Civic<span className="text-blue-400">Help</span>
                </h2>

                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[2px] text-slate-400">
                  Your voice matters
                </p>
              </div>

            </Link>

            <p className="mt-6 max-w-md text-sm leading-8 text-slate-400">
              A public problem reporting and management platform that
              connects citizens with responsible authorities. Together,
              we can make our communities cleaner, safer and better.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-base font-bold text-white">
              Quick Links
            </h3>

            <div className="mt-6 flex flex-col gap-4 text-sm">

              <Link
                to="/"
                className="transition duration-300 hover:translate-x-1 hover:text-blue-400"
              >
                Home
              </Link>

              <a
                href="/#about"
                className="transition duration-300 hover:translate-x-1 hover:text-blue-400"
              >
                About Us
              </a>

              <a
                href="/#features"
                className="transition duration-300 hover:translate-x-1 hover:text-blue-400"
              >
                Features
              </a>

              <a
                href="/#how-it-works"
                className="transition duration-300 hover:translate-x-1 hover:text-blue-400"
              >
                How It Works
              </a>

            </div>
          </div>

        </div>

        {/* COPYRIGHT SECTION */}
        <div className="flex flex-col items-center justify-between gap-3 pt-7 text-center sm:flex-row sm:text-left">

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} CivicHelp. All rights reserved.
          </p>

          <p className="text-sm text-slate-500">
            Built for better communities.
          </p>

        </div>

      </div>
    </footer>
  );
}
