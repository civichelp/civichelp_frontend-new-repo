
import { Link } from 'react-router';

const Banner = () => {
  return (
    <section
      className="relative min-h-[550px] flex items-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1800&q=85')",
      }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Banner Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 py-20">
        <div className="max-w-2xl">

          <p className="text-blue-300 font-semibold uppercase tracking-wider mb-4">
            Together for a Better Community
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            Report Public Problems.
            <span className="text-blue-400">
              {' '}Create Better Communities.
            </span>
          </h1>

          <p className="text-gray-200 text-lg leading-8 mb-8">
            Help improve your community by reporting damaged roads,
            drainage issues, waste problems and other public concerns.
            Your voice can make a difference.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">

            <Link
              to="/report"
              className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-lg font-semibold transition duration-300"
            >
              Report a Problem
            </Link>

            <Link
              to="/complaints"
              className="border border-white text-white hover:bg-white hover:text-gray-900 px-7 py-3 rounded-lg font-semibold transition duration-300"
            >
              View Complaints
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
