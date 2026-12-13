import React, { useState } from "react";
import Navbar from "./shared/Navbar";
import Footer from "./Footer";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { Button } from "./ui/button";
import { Mail, Pen, Contact } from "lucide-react";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import AppliedJobs from "./AppliedJobs";
import UpdateProfileDetails from "./UpdateProfileDetails";
import { useSelector } from "react-redux";
import useGetAllAppliedJobs from "@/hooks/useGetAllAppliedJobs";

const isResume = true;
const Profile = () => {
  useGetAllAppliedJobs();
  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-1 max-w-4xl w-full mx-auto px-4 py-8">
        {/* Top Profile Card */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-6">
              <Avatar className="h-24 w-24 border-2 border-indigo-100">
                <AvatarImage
                  src={
                    user?.profile?.profilePhoto ||
                    "https://github.com/shadcn.png"
                  }
                  alt="profile"
                />
                <AvatarFallback className="text-2xl font-bold bg-indigo-50 text-indigo-600">
                  CD
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {user?.fullName}
                </h1>
                <p className="text-gray-600 mt-1 max-w-md">
                  {user?.profile?.bio}
                </p>
              </div>
            </div>
            <Button
              onClick={() => setOpen(true)}
              variant="outline"
              size="icon"
              className="rounded-full border-indigo-200 text-indigo-600 hover:bg-indigo-50"
            >
              <Pen className="h-4 w-4" />
            </Button>
          </div>

          {/* Contact Details */}
          <div className="mt-8 flex flex-col gap-3 text-gray-700">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-gray-400" />
              <span>{user?.email}</span>
            </div>
            <div className="flex items-center gap-3">
              <Contact className="h-5 w-5 text-gray-400" />
              <span>{user?.phoneNumber}</span>
            </div>
          </div>

          {/* Skills Section */}
          <div className="mt-8">
            <h2 className="font-semibold text-lg text-gray-900 mb-3">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {user?.profile?.skills?.length !== 0 ? (
                user?.profile?.skills.map((item, index) => (
                  <Badge
                    key={index}
                    className="px-3 py-1 text-sm bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border-none"
                  >
                    {item}
                  </Badge>
                ))
              ) : (
                <span className="text-gray-500">NA</span>
              )}
            </div>
          </div>

          {/* Resume Section */}
          <div className="mt-8">
            <h2 className="font-semibold text-lg text-gray-900 mb-3">Resume</h2>
            {isResume ? (
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={user?.profile?.resume}
                className="text-indigo-600 font-medium hover:underline hover:text-indigo-700"
              >
                {user?.profile?.resumeOriginalName}
              </a>
            ) : (
              <span className="text-gray-500">NA</span>
            )}
          </div>
        </div>

        {/* Applied Jobs Table Section */}
        <div className="mt-10">
          <h2 className="font-bold text-xl text-gray-900 mb-4">Applied Jobs</h2>
          <AppliedJobs />
        </div>
      </div>

      <Footer />
      <UpdateProfileDetails open={open} setOpen={setOpen} />
    </div>
  );
};

export default Profile;
