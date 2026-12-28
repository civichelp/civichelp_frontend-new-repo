
import { createBrowserRouter } from "react-router";

import RootLayout from "../layouts/RootLayout";

import Home from "../pages/Home/Home";
import Login from "../pages/Home/Auth/Login";
import Register from "../pages/Home/Auth/Register";

import CitizenDashboard from "../pages/Home/Citizen/CitizenDashboard";
import SubmitComplaint from "../pages/Home/Citizen/SubmitComplaint";
import MyComplaints from "../pages/Home/Citizen/MyComplaints";

import ProtectedRoute from "./ProtectedRoute";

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
    ],
  },
]);

export default router;
