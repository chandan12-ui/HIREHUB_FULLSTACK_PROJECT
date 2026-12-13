import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { USER_API_ENDPOINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice"; 
import { Loader2 } from "lucide-react";

const UpdateProfileDetails = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();

  const [input, setInput] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || "",
    bio: user?.profile?.bio || "",
    skills: user?.profile?.skills?.join(", ") || "",
    file: null,
  });

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const changeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  };

   const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("fullName", input.fullName);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("bio", input.bio);
    formData.append("skills", input.skills);
    
    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      const res = await axios.put(`${USER_API_ENDPOINT}/profile/update`, formData, {
        withCredentials: true,
      });

      if (res.data.success) {
        dispatch(setUser(res.data.user));
        toast.success(res.data.message);
        setOpen(false);
      }
    } catch (error) {
      
      console.log("BACKEND ERROR DETAILS:", error.response?.data); 
      toast.error(error.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[550px] p-6 max-h-[90vh] overflow-y-auto rounded-2xl shadow-xl border-0">
        
        <DialogHeader className="mb-4 pb-4 border-b border-gray-100">
          <DialogTitle className="text-2xl font-bold text-gray-900 tracking-tight">
            Update Profile
          </DialogTitle>
          <DialogDescription className="text-sm text-gray-500 mt-1">
            Make changes to your profile here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submitHandler} className="flex flex-col gap-5 mt-2">
          
          <div className="grid gap-2">
            <Label htmlFor="name" className="text-gray-700 font-medium">Full Name</Label>
            <Input 
              type="text" 
              id="name" 
              name="fullName"
              value={input.fullName}
              onChange={changeEventHandler}
              placeholder="John Doe" 
              className="h-11 bg-gray-50 focus:bg-white focus-visible:ring-2 focus-visible:ring-indigo-600 transition-colors"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="email" className="text-gray-700 font-medium">Email Address</Label>
            <Input 
              type="email" 
              id="email" 
              name="email" 
              value={input.email}
              onChange={changeEventHandler}
              placeholder="john@example.com" 
              className="h-11 bg-gray-50 focus:bg-white focus-visible:ring-2 focus-visible:ring-indigo-600 transition-colors"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="number" className="text-gray-700 font-medium">Phone Number</Label>
            <Input 
              type="tel" 
              id="number" 
              name="phoneNumber" 
              value={input.phoneNumber}
              onChange={changeEventHandler}
              placeholder="+1 (555) 000-0000" 
              className="h-11 bg-gray-50 focus:bg-white focus-visible:ring-2 focus-visible:ring-indigo-600 transition-colors"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="bio" className="text-gray-700 font-medium">Bio</Label>
            <Input 
              type="text" 
              id="bio" 
              name="bio" 
              value={input.bio}
              onChange={changeEventHandler}
              placeholder="Passionate frontend developer..." 
              className="h-11 bg-gray-50 focus:bg-white focus-visible:ring-2 focus-visible:ring-indigo-600 transition-colors"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="skills" className="text-gray-700 font-medium">Skills</Label>
            <Input 
              type="text" 
              id="skills" 
              name="skills" 
              value={input.skills}
              onChange={changeEventHandler}
              placeholder="React, Node, MongoDB (comma separated)" 
              className="h-11 bg-gray-50 focus:bg-white focus-visible:ring-2 focus-visible:ring-indigo-600 transition-colors"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="file" className="text-gray-700 font-medium">Resume</Label>
            <Input 
              type="file" 
              id="file" 
              name="file" 
              accept="application/pdf" 
              onChange={changeFileHandler} 
              className="h-11 pt-1.5 bg-gray-50 cursor-pointer file:mr-4 file:rounded-md file:border-0 file:bg-indigo-100 file:px-4 file:py-1.5 file:text-sm file:font-semibold file:text-indigo-700 hover:file:bg-indigo-200 file:transition-colors transition-colors"
            />
          </div>

          <DialogFooter className="mt-6 pt-4 flex flex-col sm:flex-row gap-3 sm:gap-3 border-t border-gray-100">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setOpen(false)}
              disabled={loading}
              className="w-full sm:w-auto h-11 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full sm:w-auto h-11 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-md shadow-indigo-600/20 transition-all"
            >
              {loading ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateProfileDetails;