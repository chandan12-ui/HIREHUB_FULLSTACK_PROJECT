import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Eye, MoreHorizontal } from "lucide-react"; // ✅ Removed Edit2
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";



const AdminJobsTable = () => {
  const navigate = useNavigate();
  
  // ✅ Read data from the job slice
  const { allAdminJobs, searchJobByText } = useSelector((store) => store.job);

  const [filterJobs, setFilterJobs] = useState(allAdminJobs);

  // ✅ Filter jobs based on search text
  useEffect(() => {
    const filtered = allAdminJobs?.filter((job) => {
      if (!searchJobByText) return true;
      return (
        job?.title?.toLowerCase().includes(searchJobByText.toLowerCase()) ||
        job?.company?.companyName
          ?.toLowerCase()
          .includes(searchJobByText.toLowerCase())
      );
    });
    setFilterJobs(filtered);
  }, [allAdminJobs, searchJobByText]);

  // If no jobs exist
  if (!allAdminJobs || allAdminJobs.length === 0) {
    return (
      <div className="mt-6 border border-gray-200 rounded-xl bg-white shadow-sm p-12 text-center text-gray-500">
        <p className="text-lg font-medium">No jobs posted yet.</p>
        <p className="text-sm mt-1">
          Click "New Job" to post your first opening.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden">
      <Table>
        <TableCaption className="mb-4 text-gray-500">
          A list of your recently posted jobs.
        </TableCaption>
        <TableHeader className="bg-gray-50/80">
          <TableRow>
            <TableHead className="font-semibold text-gray-900">
              Company Name
            </TableHead>
            <TableHead className="font-semibold text-gray-900">
              Job Role
            </TableHead>
            <TableHead className="font-semibold text-gray-900">
              Date Posted
            </TableHead>
            <TableHead className="text-right font-semibold text-gray-900">
              Action
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {filterJobs?.length > 0 ? (
            filterJobs.map((job) => (
              <TableRow
                key={job._id}
                className="hover:bg-gray-50/50 transition-colors"
              >
                <TableCell className="font-medium text-gray-900">
                  {job.company?.companyName || "N/A"}
                </TableCell>

                <TableCell className="text-gray-700">{job.title}</TableCell>

                <TableCell className="text-gray-500">
                  {new Date(job.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </TableCell>

                <TableCell className="text-right">
                  <Popover>
                    <PopoverTrigger
                      nativeButton={false}
                      render={
                        <div className="cursor-pointer p-2 hover:bg-gray-100 rounded-md inline-block" />
                      }
                    >
                      <MoreHorizontal className="h-5 w-5 text-gray-600" />
                    </PopoverTrigger>
                    <PopoverContent className="w-40 p-2" align="end">
                      
                      {/* ✅ Only Applicants Button remains */}
                      <div
                        onClick={() => navigate(`/admin/jobs/${job._id}/applicants`)}
                        className="flex items-center gap-2 p-2 hover:bg-emerald-50 text-emerald-700 rounded-md cursor-pointer text-sm font-medium transition-colors"
                      >
                        <Eye className="h-4 w-4" />
                        <span>Applicants</span>
                      </div>
                      
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={4} className="text-center py-8 text-gray-500">
                No jobs found matching your search.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminJobsTable;