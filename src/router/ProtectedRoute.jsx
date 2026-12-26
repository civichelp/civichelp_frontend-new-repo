
import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ allowedRoles }) {
  const { user, role, loading } = useAuth();
  const location = useLocation();

  // Wait until authentication and user profile loading finish
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-semibold text-slate-600">
          Loading...
        </p>
      </div>
    );
  }

  // If user is not logged in
  if (!user) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  // If MongoDB user profile or role is unavailable
  if (!role) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-red-600">
          Unable to load user profile. Please try again.
        </p>
      </div>
    );
  }

  // Check user's role permission
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
  }

  // Allow access to the protected page
  return <Outlet />;
}
