import React from "react";
import {
  Table,
  TableCaption,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { useSelector } from "react-redux";

const AppliedJobs = () => {
  // ✅ Fixed: Used => instead of =
  const { allAppliedJobs } = useSelector((store) => store.job);

  // Helper function to color the status
  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "accepted":
        return <Badge className="bg-emerald-100 text-emerald-800 border-none">Accepted</Badge>;
      case "rejected":
        return <Badge className="bg-red-100 text-red-800 border-none">Rejected</Badge>;
      default:
        return <Badge className="bg-yellow-100 text-yellow-800 border-none">Pending</Badge>;
    }
  };

  return (
    <div className="mt-6 border rounded-lg bg-white overflow-hidden shadow-sm">
      <Table>
        <TableCaption className="mb-4">
          A list of your applied jobs.
        </TableCaption>
        <TableHeader className="bg-gray-50">
          <TableRow>
            <TableHead className="font-semibold">Date</TableHead>
            <TableHead className="font-semibold">Job Role</TableHead>
            <TableHead className="font-semibold">Company</TableHead>
            <TableHead className="font-semibold">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {/* ✅ Fixed: Added optional chaining and empty state check */}
          {!allAppliedJobs || allAppliedJobs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="text-center py-6 text-gray-500">
                You have not applied for any job yet.
              </TableCell>
            </TableRow>
          ) : (
            allAppliedJobs.map((item) => (
              <TableRow key={item._id}>
                {/* ✅ Fixed: Using real data from Redux */}
                <TableCell>
                  {new Date(item.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </TableCell>
                <TableCell className="font-medium text-gray-900">
                  {item.job?.title || "N/A"}
                </TableCell>
                <TableCell>
                  {item.job?.company?.companyName || "N/A"}
                </TableCell>
                <TableCell>
                  {getStatusBadge(item.status)}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AppliedJobs;