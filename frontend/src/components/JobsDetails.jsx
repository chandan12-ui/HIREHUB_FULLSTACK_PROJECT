import React, { useEffect, useState } from "react";
import Navbar from "./shared/Navbar";
import Footer from "./Footer";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  MapPin,
  Briefcase,
  Calendar,
  Users,
  Banknote,
  CheckCircle2,
} from "lucide-react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { APPLICATION_API_ENDPOINT, JOB_API_ENDPOINT } from "@/utils/constant";
import { setSingleJob } from "@/redux/jobSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";

const JobsDetails = () => {
  const params = useParams();
  const jobId = params.id;
  
  const { user } = useSelector((store) => store.auth);
  const { singleJob } = useSelector((store) => store.job);
  
  const dispatch = useDispatch();
  
  const [isApplied, setIsApplied] = useState(false);

 useEffect(() => {
    if (singleJob && user) {
      const hasApplied = singleJob.application?.some((application) => {
        const applicantId = application.applicant?._id || application.applicant || application;
        return applicantId?.toString() === user?._id?.toString();
      });
      setIsApplied(hasApplied || false);
    }
  }, [singleJob, user]);

  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        const res = await axios.get(`${JOB_API_ENDPOINT}/get/${jobId}`, {
          withCredentials: true,
        });
        if (res.data.success) {
          dispatch(setSingleJob(res.data.job));
        }
      } catch (error) {
        console.log("Error fetching job:", error);
      }
    };
    
    if (jobId) {
      fetchSingleJob();
    }
  }, [jobId, dispatch]);

   const applyJobHandler = async () => {
    try {
      const res = await axios.get(`${APPLICATION_API_ENDPOINT}/apply/${jobId}`, {
        withCredentials: true,
      });
      
      if (res.data.success) {
        setIsApplied(true); 
        toast.success(res.data.message);
        
        
        const updatedSingleJob = await axios.get(`${JOB_API_ENDPOINT}/get/${jobId}`, { 
          withCredentials: true 
        });
        
        if (updatedSingleJob.data.success) {
            dispatch(setSingleJob(updatedSingleJob.data.job));
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Failed to apply");
    }
  };
  const daysAgoFunction = (mongoDbTime) => {
    if (!mongoDbTime) return 0;
    const createdAt = new Date(mongoDbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdAt;
    return Math.floor(timeDifference / (24 * 60 * 60 * 1000));
  };

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col">
      <Navbar />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {singleJob?.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3 mt-4">
            <Badge variant="secondary" className="bg-indigo-50 text-indigo-700 font-medium border-none px-3 py-1">
              {singleJob?.position} Positions
            </Badge>
            <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 font-medium border-none px-3 py-1">
              {singleJob?.jobType}
            </Badge>
            <Badge variant="secondary" className="bg-amber-50 text-amber-700 font-medium border-none px-3 py-1">
              {singleJob?.salary} LPA
            </Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-4">
                Job Description
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                {singleJob?.description}
              </p>

              <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-4">
                Job Details
              </h2>
              <div className="grid sm:grid-cols-2 gap-y-6 gap-x-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Role</p>
                    <p className="text-gray-900 font-semibold">
                      {singleJob?.title}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Location</p>
                    <p className="text-gray-900 font-semibold">
                      {singleJob?.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    <Banknote className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Salary</p>
                    <p className="text-gray-900 font-semibold">
                      {singleJob?.salary} LPA
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Experience</p>
                    <p className="text-gray-900 font-semibold">
                      {singleJob?.experienceLevel} Years
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Applicants</p>
                    <p className="text-gray-900 font-semibold">
                      {singleJob?.application?.length} Applicants
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Posted Date</p>
                    <p className="text-gray-900 font-semibold">
                      {daysAgoFunction(singleJob?.createdAt) === 0
                        ? "Today"
                        : `${daysAgoFunction(singleJob?.createdAt)} Days Ago`}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-24">
              <h3 className="font-semibold text-gray-900 mb-2">Ready to apply?</h3>
              <p className="text-sm text-gray-500 mb-6">
                Make sure your profile is up to date before applying.
              </p>

              <Button
                onClick={isApplied ? null : applyJobHandler}
                disabled={isApplied}
                className={`w-full py-6 text-lg font-semibold rounded-xl shadow-md transition-all duration-200 ${
                  isApplied
                    ? "bg-gray-100 hover:bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200 shadow-none"
                    : "bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer hover:shadow-lg hover:shadow-indigo-200"
                }`}
              >
                {isApplied ? "Already Applied" : "Apply Now"}
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default JobsDetails;