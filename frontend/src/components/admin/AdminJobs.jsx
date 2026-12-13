import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import Footer from "../Footer";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import AdminJobsTable from "./AdminJobsTable";
import useGetAllAdminJobs from "@/hooks/useGetAllAdminJobs";
import { setSearchJobByText } from "@/redux/jobSlice";


const AdminJobs = () => {
  useGetAllAdminJobs();

  const [input, setInput] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(setSearchJobByText(input));
  }, [input, dispatch]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50/50">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <input
            type="text"
            onChange={(e) => setInput(e.target.value)}
            placeholder="Filter by job title or company..."
            className="w-full sm:w-96 h-11 px-4 rounded-lg border border-gray-200 bg-white text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-600 transition-all"
          />

          <Button
            onClick={() => navigate("/admin/jobs/create")}
            className="w-full sm:w-auto h-11 px-6 bg-indigo-600 hover:bg-indigo-700 text-white gap-2 shadow-md shadow-indigo-600/20 rounded-lg"
          >
            <Plus className="h-4 w-4" />
            New Job
          </Button>
        </div>

        <AdminJobsTable />
      </main>

      <Footer />
    </div>
  );
};

export default AdminJobs;
