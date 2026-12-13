import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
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
import ProtectedRoute from "./components/admin/ProtectedRoute";

function App() {
  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/Login",
      element: <Login />,
    },
    {
      path: "/Signup",
      element: <Signup />,
    },
    {
      path:'/jobs',
      element:<Jobs/>
    },
    {
      path:'/jobs/details/:id',
      element:<JobsDetails/>
    },
    {
      path:'/profile',
      element:<Profile/>
    },
    //Admin Panel Wrok
    {
      path:'/admin/companies',
      element:<ProtectedRoute> <Companies/></ProtectedRoute>
    },
    {
      path:'/admin/companies/create',
      element:<ProtectedRoute> <CreateCompany/></ProtectedRoute>
    },
    {
      path:'/admin/companies/:id',
      element:<ProtectedRoute><ComapnySetup/></ProtectedRoute>
    },
    {
      path:'/admin/jobs',
      element:<ProtectedRoute><AdminJobs/></ProtectedRoute>
    },
    {
      path:'/admin/jobs/create',
      element: <ProtectedRoute><PostJobs/></ProtectedRoute>
    },
    {
      path:'/admin/jobs/:id/applicants',
      element:<ProtectedRoute><Applicants/></ProtectedRoute>
    },
  ]);

  return (
    <>
      <RouterProvider router={appRouter} />
    </>
  );
}

export default App;
