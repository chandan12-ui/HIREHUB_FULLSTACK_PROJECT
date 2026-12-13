import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import LatestJobCard from "./LatestJobCard";
import { useSelector } from "react-redux";



const LatestJob = () => {
  const { allJobs } = useSelector((store) => store.job);
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50/50">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">Latest jobs</h2>
          <p className="text-lg text-gray-500 mt-3 mb-8">
            Fresh opportunities posted by top companies
          </p>
          <Link
            to="/jobs"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-6 py-2.5 rounded-full hover:bg-indigo-100 transition-colors"
          >
            View all jobs <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Job Grid */}
        {allJobs.length === 0 ? (
        <span className="text-gray-500 text-lg">No jobs available right now.</span>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* ✅ 2. Loop through the jobs and pass each one as a prop */}
          {allJobs.map((job) => (
            <LatestJobCard key={job._id} job={job} />
          ))}
        </div>
      )}
      </div>
    </section>
  );
};

export default LatestJob;