import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import {
  FileText,
  Mail,
  MoreHorizontal,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { toast } from "sonner";
import { APPLICATION_API_ENDPOINT } from "@/utils/constant";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { setApplicants } from "@/redux/applicationSlice";

const ApplicantsTable = () => {
  const { applicants } = useSelector((store) => store.application);
  const dispatch = useDispatch();

  const statusHandler = async (status, id) => {
    try {
      const res = await axios.post(
        `${APPLICATION_API_ENDPOINT}/status/${id}/update`,
        { status },
        { withCredentials: true },
      );

      if (res.data.success) {
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Failed to update status");
    }
  };

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "accepted":
        return (
          <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100">
            Accepted
          </Badge>
        );
      case "rejected":
        return (
          <Badge className="bg-red-50 text-red-700 border-red-200 hover:bg-red-100">
            Rejected
          </Badge>
        );
      default:
        return (
          <Badge className="bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100">
            Pending
          </Badge>
        );
    }
  };

  if (!applicants || applicants.length === 0) {
    return (
      <div className="border border-gray-200 rounded-xl bg-white shadow-sm p-12 text-center text-gray-500">
        <p className="text-lg font-medium">No applicants yet.</p>
      </div>
    );
  }

  return (
    <div className="border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden">
      <Table>
        <TableCaption className="mb-4 text-gray-500">
          A list of candidates who applied for this job.
        </TableCaption>
        <TableHeader className="bg-gray-50/80">
          <TableRow>
            <TableHead className="font-semibold text-gray-900">Name</TableHead>
            <TableHead className="font-semibold text-gray-900">Email</TableHead>
            <TableHead className="font-semibold text-gray-900">
              Resume
            </TableHead>
            <TableHead className="font-semibold text-gray-900">Date</TableHead>
            <TableHead className="text-right font-semibold text-gray-900">
              Action
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {applicants.map((application) => (
            <TableRow
              key={application._id}
              className="hover:bg-gray-50/50 transition-colors"
            >
              <TableCell className="flex items-center gap-3">
                <Avatar className="h-9 w-9 border">
                  <AvatarImage
                    src={application.applicant?.profile?.profilePhoto}
                  />
                  <AvatarFallback className="bg-indigo-100 text-indigo-700 font-medium">
                    {application.applicant?.fullName?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <span className="font-medium text-gray-900">
                  {application.applicant?.fullName}
                </span>
              </TableCell>

              <TableCell className="text-gray-600">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-400" />
                  {application.applicant?.email}
                </div>
              </TableCell>

              <TableCell>
                {application.applicant?.profile?.resume ? (
                  <a
                    href={application.applicant.profile.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 font-medium hover:underline"
                  >
                    <FileText className="h-4 w-4" />
                    View Resume
                  </a>
                ) : (
                  <span className="text-gray-400 text-sm italic">
                    No Resume
                  </span>
                )}
              </TableCell>

              <TableCell className="text-gray-500">
                {new Date(application.createdAt).toLocaleDateString("en-IN", {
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
                    {/* Accept Button */}
                    <div
                      onClick={() => statusHandler("accepted", application._id)}
                      className="flex items-center gap-2 p-2 hover:bg-emerald-50 text-emerald-700 rounded-md cursor-pointer text-sm font-medium transition-colors"
                    >
                      <CheckCircle className="h-4 w-4" />
                      <span>Accept</span>
                    </div>

                    {/* Reject Button */}
                    <div
                      onClick={() => statusHandler("rejected", application._id)}
                      className="flex items-center gap-2 p-2 hover:bg-red-50 text-red-700 rounded-md cursor-pointer text-sm font-medium transition-colors"
                    >
                      <XCircle className="h-4 w-4" />
                      <span>Reject</span>
                    </div>
                  </PopoverContent>
                </Popover>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ApplicantsTable;
