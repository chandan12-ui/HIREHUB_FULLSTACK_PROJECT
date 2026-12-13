import React from "react";
import { Button } from "./ui/button";
import { Bookmark } from "lucide-react";
import { Avatar, AvatarImage } from "./ui/avatar";
import { useNavigate } from "react-router-dom";

const Job = ({ job }) => {
  const jobData = job;
  const navigate = useNavigate();
  const jobId = job?._id;

  const daysAgoFunction = (mongoDbTime) => {
    if (!mongoDbTime) return 0;
    const createdAt = new Date(mongoDbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdAt;
    return Math.floor(timeDifference / (24 * 60 * 60 * 1000));
  };

  return (
    <div className="p-5 rounded-md shadow-xl bg-white border border-gray-200 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            
            {jobData?.createdAt ? (
              daysAgoFunction(jobData.createdAt) === 0 ? (
                "Today"
              ) : (
                `${daysAgoFunction(jobData.createdAt)} Days Ago`
              )
            ) : (
              "Loading..."
            )}
          </p>
          <Button variant="outline" className="rounded-full" size="icon">
            <Bookmark />
          </Button>
        </div>

        
        <div className="flex items-center gap-2 my-2">
          <Button className="p-6" variant="outline" size="icon">
            <Avatar>
              <AvatarImage
                src={jobData?.company?.logo || "https://github.com/shadcn.png"}
              />
            </Avatar>
          </Button>
          <div>
            <h1 className="font-bold text-lg">
              {jobData?.company?.companyName || "Company Name"}
            </h1>
            <p className="text-sm text-gray-500">
              {jobData?.location || "India"}
            </p>
          </div>
        </div>

       
        <div>
          <h1 className="font-bold text-lg my-2">
            {jobData?.title || "Job Title"}
          </h1>
          <p className="text-sm text-gray-600 line-clamp-2">
            {jobData?.description || "No description available."}
          </p>
        </div>

        {/* Badges */}
        <div className="flex items-center gap-2 mt-4">
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-700">
            {jobData?.jobType || "Full Time"}
          </span>
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-700">
            {jobData?.experienceLevel
              ? `${jobData.experienceLevel}`
              : "2-3 Years Experience"}
          </span>
        </div>
      </div>

      {/* Bottom Row: Buttons */}
      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
        <Button
          // ✅ Fixed route path
          onClick={() => navigate(`/jobs/details/${jobId}`)}
          className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white"
        >
          Details
        </Button>
        <Button
          variant="outline"
          className="flex-1 border-indigo-600 text-indigo-600 hover:bg-indigo-50"
        >
          Save For later
        </Button>
      </div>
    </div>
  );
};

export default Job;