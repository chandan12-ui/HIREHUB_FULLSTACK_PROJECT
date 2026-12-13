import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import Footer from "../Footer";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, AlertCircle, Loader2 } from "lucide-react"; // ✅ Added Loader2
import axios from "axios";
import { JOB_API_ENDPOINT } from "@/utils/constant";
import { toast } from "sonner";
import { useSelector } from "react-redux";

const PostJobs = () => {
  const navigate = useNavigate();
  const { companies } = useSelector((store) => store.company);
  
  const [loading, setLoading] = useState(false); // ✅ Added loading state

  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    location: "",
    jobType: "",
    experienceLevel: "",
    position: "",
    companyId: "",
  });

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true); // ✅ Start loading
      const res = await axios.post(`${JOB_API_ENDPOINT}/postJob`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/admin/jobs");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Failed to post job");
    } finally {
      setLoading(false); // ✅ Stop loading
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50/50">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8">
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-100">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate(-1)}
              className="rounded-full"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Post a New Job
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Fill in the details below to create a new job opening.
              </p>
            </div>
          </div>

          {/* Warning Message */}
          {companies?.length === 0 && (
            <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
              <div>
                <h3 className="text-sm font-medium text-amber-800">
                  No Company Registered
                </h3>
                <p className="text-sm text-amber-700 mt-1">
                  You must register a company before you can post a job.
                </p>
                <Button
                  onClick={() => navigate("/admin/companies/create")}
                  className="mt-3 h-8 px-4 text-xs bg-amber-600 hover:bg-amber-700 text-white"
                >
                  Create Company Now
                </Button>
              </div>
            </div>
          )}

          {/* Form */}
          <form className="grid gap-6" onSubmit={submitHandler}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="grid gap-2">
                <Label className="text-gray-700 font-medium">Job Title</Label>
                <Input
                  type="text"
                  name="title"
                  value={input.title}
                  onChange={changeEventHandler}
                  placeholder="e.x. Frontend Developer"
                  className="h-11"
                />
              </div>

              <div className="grid gap-2">
                <Label className="text-gray-700 font-medium">
                  Company Name
                </Label>
                <select
                  name="companyId"
                  value={input.companyId}
                  onChange={changeEventHandler}
                  className="h-11 px-4 rounded-md border border-gray-200 text-sm bg-white focus:ring-2 focus:ring-indigo-600/20 focus:outline-none"
                >
                  <option value="">Select a company</option>
                  {companies?.map((company) => (
                    <option key={company._id} value={company._id}>
                      {company.companyName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="grid gap-2">
                <Label className="text-gray-700 font-medium">Location</Label>
                <Input
                  type="text"
                  name="location"
                  value={input.location}
                  onChange={changeEventHandler}
                  placeholder="e.x. Mumbai, India"
                  className="h-11"
                />
              </div>

              <div className="grid gap-2">
                <Label className="text-gray-700 font-medium">Job Type</Label>
                <select
                  name="jobType"
                  value={input.jobType}
                  onChange={changeEventHandler}
                  className="h-11 px-4 rounded-md border border-gray-200 text-sm bg-white focus:ring-2 focus:ring-indigo-600/20 focus:outline-none"
                >
                  <option value="">Select Job Type</option>
                  <option value="full-time">Full Time</option>
                  <option value="part-time">Part Time</option>
                  <option value="contract">Contract</option>
                </select>
              </div>

              <div className="grid gap-2">
                <Label className="text-gray-700 font-medium">
                  Salary (LPA)
                </Label>
                <Input
                  type="number"
                  name="salary"
                  value={input.salary}
                  onChange={changeEventHandler}
                  placeholder="e.x. 12"
                  className="h-11"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="grid gap-2">
                <Label className="text-gray-700 font-medium">
                  Experience Level (Years)
                </Label>
                <Input
                  type="number"
                  name="experienceLevel"
                  value={input.experienceLevel}
                  onChange={changeEventHandler}
                  placeholder="e.x. 2"
                  className="h-11"
                />
              </div>
              <div className="grid gap-2">
                <Label className="text-gray-700 font-medium">
                  Open Positions
                </Label>
                <Input
                  type="number"
                  name="position"
                  value={input.position}
                  onChange={changeEventHandler}
                  placeholder="e.x. 5"
                  className="h-11"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label className="text-gray-700 font-medium">
                Job Description
              </Label>
              <textarea
                name="description"
                value={input.description}
                onChange={changeEventHandler}
                rows="4"
                placeholder="Describe the role, responsibilities..."
                className="w-full p-4 rounded-md border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600/20 resize-none"
              ></textarea>
            </div>

            <div className="grid gap-2">
              <Label className="text-gray-700 font-medium">Requirements</Label>
              <textarea
                name="requirements"
                value={input.requirements}
                onChange={changeEventHandler}
                rows="3"
                placeholder="List the requirements (comma separated)..."
                className="w-full p-4 rounded-md border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600/20 resize-none"
              ></textarea>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 mt-4 pt-6 border-t border-gray-100">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
                disabled={loading} // ✅ Disable cancel while loading
                className="h-11 px-6 rounded-lg"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={companies?.length === 0 || loading} // ✅ Disable while loading
                className="h-11 px-6 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white gap-2 shadow-md shadow-indigo-600/20"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Posting...
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" /> Post Job
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PostJobs;