import React from "react";
import Navbar from "./shared/Navbar.jsx";
import FilterCard from "./FilterCard.jsx";
import Job from "./Job.jsx";
import Footer from "./Footer.jsx";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";

const Jobs = () => {
  const { allJobs, selectedFilters } = useSelector((store) => store.job);

  const filteredJobs = allJobs?.filter((job) => {
    if (selectedFilters.length === 0) return true;

    return selectedFilters.some((filter) => {
      
      const matchLocation = job?.location?.toLowerCase() === filter.toLowerCase();
      
      
      const matchTitle = job?.title?.toLowerCase().includes(filter.toLowerCase());
      
      
     

      return matchLocation || matchTitle;
    });
  });

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      
      <div className="flex-1 max-w-7xl w-full mx-auto mt-5 px-4 mb-10">
        <div className="flex gap-5">
          
          <div className="w-20 md:w-64 shrink-0">
            <FilterCard />
          </div>

          <div className="flex-1 min-h-[70vh] overflow-y-auto pb-5">
            {filteredJobs?.length <= 0 ? (
              <span className="text-lg font-medium text-gray-500">No Jobs Found matching your filters</span>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredJobs?.map((job) => (
                  <motion.div
                  initial={{opacity:0,x:100}}
                  animate={{opacity:1,x:0}}
                  exit={{opacity:0,x:-100}}
                  transition={{duration:0.3}}
                   key={job._id}>
                    <Job job={job} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Jobs;