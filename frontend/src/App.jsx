import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from "./components/shared/Navbar";
import Signup from "./components/auth/Signup.jsx";
import Login from "./components/auth/Login.jsx";
import Home from "./components/Home.jsx";
import Jobs from "./components/Jobs.jsx";
import AdminJobs from "./components/admin/AdminJobs.jsx";
import Profile from "./components/Profile";
import JobsDetails from "./components/JobsDetails";
import Companies from "./components/admin/Companies";
import CreateCompany from "./components/admin/CreateCompany";
import ComapnySetup from "./components/admin/ComapnySetup";
import PostJobs from "./components/admin/PostJobs";
import Applicants from "./components/admin/Applicants";

// ✅ Correct path to ProtectedRoute
import ProtectedRoute from "./components/auth/ProtectedRoute";

function App() {
  const appRouter = createBrowserRouter([
    // Public routes
    { path: "/", element: <Home /> },
    { path: "/login", element: <Login /> },
    { path: "/signup", element: <Signup /> },
    { path: "/jobs", element: <Jobs /> },
    { path: "/jobs/details/:id", element: <JobsDetails /> },

    // Student-only routes
    {
      element: <ProtectedRoute allowedRoles={["student"]} />,
      children: [
        { path: "/profile", element: <Profile /> },
      ],
    },

    // Recruiter-only routes
    {
      element: <ProtectedRoute allowedRoles={["recruiter"]} />,
      children: [
        { path: "/admin/companies", element: <Companies /> },
        { path: "/admin/companies/create", element: <CreateCompany /> },
        { path: "/admin/companies/:id", element: <ComapnySetup /> },
        { path: "/admin/jobs", element: <AdminJobs /> },
        { path: "/admin/jobs/create", element: <PostJobs /> },
        { path: "/admin/jobs/:id/applicants", element: <Applicants /> },
      ],
    },
  ]);

  return <RouterProvider router={appRouter} />;
}

export default App;