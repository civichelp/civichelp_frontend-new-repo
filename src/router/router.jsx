
import { createBrowserRouter } from "react-router";

import RootLayout from "../layouts/RootLayout";

import Home from "../pages/Home/Home";
import Login from "../pages/Home/Auth/Login";
import Register from "../pages/Home/Auth/Register";

import CitizenDashboard from "../pages/Home/Citizen/CitizenDashboard";
import SubmitComplaint from "../pages/Home/Citizen/SubmitComplaint";
import MyComplaints from "../pages/Home/Citizen/MyComplaints";

import ProtectedRoute from "./ProtectedRoute";

// Authority
import AuthorityLayout from "../pages/Home/Authority/AuthorityLayout";
import AuthorityDashboard from "../pages/Home/Authority/AuthorityDashboard";
import AllComplaints from "../pages/Home/Authority/AllComplaints";
import ComplaintDetails from "../pages/Home/Authority/ComplaintDetails";
import UpdateComplaint from "../pages/Home/Authority/UpdateComplaint";

// Admin
import AdminLayout from "../pages/Home/Admin/AdminLayout";
import AdminDashboard from "../pages/Home/Admin/AdminDashboard";
import ManageUsers from "../pages/Home/Admin/ManageUsers";
import ManageComplaints from "../pages/Home/Admin/ManageComplaints";
import ManageCategories from "../pages/Home/Admin/ManageCategories";
import ManageAuthorities from "../pages/Home/Admin/ManageAuthorities";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },

      // ================= CITIZEN PROTECTED ROUTES =================
      {
        element: <ProtectedRoute allowedRoles={["citizen"]} />,
        children: [
          {
            path: "citizen/dashboard",
            Component: CitizenDashboard,
          },
          {
            path: "citizen/submit-complaint",
            Component: SubmitComplaint,
          },
          {
            path: "citizen/my-complaints",
            Component: MyComplaints,
          },
        ],
      },

      // ================= AUTHORITY PROTECTED ROUTES =================
      {
        path: "authority",
        element: (
          <ProtectedRoute allowedRoles={["authority"]}>
            <AuthorityLayout />
          </ProtectedRoute>
        ),
        children: [
          {
            index: true,
            element: <AuthorityDashboard />,
          },
          {
            path: "complaints",
            element: <AllComplaints />,
          },
          {
            path: "complaints/:id",
            element: <ComplaintDetails />,
          },
          {
            path: "complaints/:id/update",
            element: <UpdateComplaint />,
          },
        ],
      },

      // ================= ADMIN PROTECTED ROUTES =================
      {
        path: "admin",
        element: (
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout />
          </ProtectedRoute>
        ),
        children: [
          {
            path: "dashboard",
            element: <AdminDashboard />,
          },
          {
            path: "users",
            element: <ManageUsers />,
          },
          {
            path: "complaints",
            element: <ManageComplaints />,
          },
          {
            path: "categories",
            element: <ManageCategories />,
          },
          {
            path: "authorities",
            element: <ManageAuthorities />,
          },
          
        ],
      },
    ],
  },
]);

export default router;
