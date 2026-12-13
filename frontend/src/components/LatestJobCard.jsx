import React from "react";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";

const LatestJobCard = ({ job }) => {
  const navigate = useNavigate(); 

  return (
    <div 
      // ✅ Added arrow function and fixed route path
      onClick={() => navigate(`/jobs/details/${job?._id}`)} 
      className="group relative bg-white/80 backdrop-blur-sm border border-gray-100 rounded-[1.25rem] p-6 shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-1 hover:border-indigo-100 transition-all duration-300 cursor-pointer flex flex-col justify-between"
    >
    
      <div className="flex flex-col gap-1.5 mb-5">
        <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
          {job?.company?.companyName || "Company Name"}
        </h3>
        <p className="text-sm font-medium text-gray-500 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400"></span> 
          {job?.location || "Location"}
        </p>
      </div>

      <div className="mb-6 flex-1">
        <h2 className="text-lg font-semibold text-gray-800 mb-2.5 truncate">
          {job?.title || "Job Title"}
        </h2>
        <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
          {job?.description || "Job description..."}
        </p>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-wrap items-center gap-2.5 mt-auto">
        <Badge variant="secondary" className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-semibold px-3 py-1 rounded-md border-none">
          {job?.position || 1} Positions
        </Badge>
        <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-semibold px-3 py-1 rounded-md border-none">
          {job?.jobType || "Full Time"}
        </Badge>
        <Badge variant="secondary" className="bg-amber-50 text-amber-700 hover:bg-amber-100 font-semibold px-3 py-1 rounded-md border-none">
          {job?.salary || 0} LPA
        </Badge>
      </div>

    </div>
  );
};

export default LatestJobCard;