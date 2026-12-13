import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import Footer from "../Footer";
import ApplicantsTable from "./ApplicantsTable";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "../ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import axios from "axios";
import { APPLICATION_API_ENDPOINT } from "@/utils/constant";
import { useDispatch } from "react-redux";
// ✅ Fixed: Importing setApplicants to match your slice
import { setApplicants } from "@/redux/applicationSlice"; 
import { toast } from "sonner"; // ✅ Fixed: Added missing import

const Applicants = () => {
  const navigate = useNavigate();
  const params = useParams();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true); // ✅ Added loading state

  useEffect(() => {
    const fetchAllApplicants = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `${APPLICATION_API_ENDPOINT}/${params.id}/applicants`,
          { withCredentials: true }
        );
        
        if (res.data.success) {
          // ✅ Fixed: Dispatching to match your slice action
          dispatch(setApplicants(res.data.job.application || []));
        }
      } catch (error) {
        console.log(error);
        toast.error(error.response?.data?.message || "Failed to fetch applicants");
      } finally {
        setLoading(false);
      }
    };
    
    if (params.id) {
      fetchAllApplicants();
    }
  }, [params.id, dispatch]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50/50">
      <Navbar />
      
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate(-1)}
            className="rounded-full shadow-sm bg-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Applicants</h1>
            <p className="text-sm text-gray-500 mt-1">
              Review candidates who applied for this position.
            </p>
          </div>
        </div>

        {/* ✅ Show loading spinner while fetching */}
        {loading ? (
          <div className="flex justify-center items-center h-40">
            <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
          </div>
        ) : (
          <ApplicantsTable />
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default Applicants;