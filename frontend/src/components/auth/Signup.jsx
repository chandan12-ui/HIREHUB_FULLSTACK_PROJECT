import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { RadioGroup } from "@/components/ui/radio-group";
import { toast } from "sonner";
import axios from "axios";
import { setLoading } from "@/redux/authSlice";


import { USER_API_ENDPOINT } from "@/utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { Loader2 } from "lucide-react";

const Signup = () => {
  const [input, setInput] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "",
    file: "",
  });
  const {loading,user}=useSelector(store=>store.auth);
  const navigate = useNavigate();
  const dispatch=useDispatch();
 

  const changEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const changeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  };
  const submitHandler = async (e) => {
    e.preventDefault();
    const formdata = new FormData();

    formdata.append("fullName", input.fullName);
    formdata.append("email", input.email);
    formdata.append("phoneNumber", input.phoneNumber);
    formdata.append("role", input.role);
    formdata.append("password", input.password);
    if (input.file) {
      formdata.append("file", input.file);
    }
    try {
      dispatch(setLoading(true))
      const res = await axios.post(`${USER_API_ENDPOINT}/register`, formdata, {
        withCredentials: true,
      });
      if (res.data.success) {
        navigate("/login");

        toast.success(res.data.message);
      } else {
        toast.error(res.data.message || "Registration failed");
      }
    } catch (error) {
      console.log(error);
      console.log("Status:", error.response?.status);
      console.log("Data:", error.response?.data);
      toast.error(error.response?.data?.message || "Registration failed");
    }
    finally{
      dispatch(setLoading(false));
    }
  };
  useEffect(()=>{
      if(user){
        navigate("/")
      }
    },[])
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="flex items-center justify-center px-4 py-12">
        <form
          onSubmit={submitHandler}
          className="w-full max-w-md bg-white rounded-xl shadow-sm border border-gray-200 p-8"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900">
              Create your account
            </h1>
            <p className="text-sm text-gray-500 mt-2">
              Join HireHub and start your journey
            </p>
          </div>

          {/* Full Name */}
          <div className="mb-4">
            <Label htmlFor="fullname" className="mb-2 block text-gray-700">
              Full Name
            </Label>
            <Input
              id="fullName"
              name="fullName"
              type="text"
              value={input.fullName}
              onChange={changEventHandler}
              placeholder="Enter your full name"
              className="w-full"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <Label htmlFor="email" className="mb-2 block text-gray-700">
              Email
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={input.email}
              onChange={changEventHandler}
              placeholder="Enter your email"
              className="w-full"
            />
          </div>

          {/* Phone */}
          <div className="mb-4">
            <Label htmlFor="phone" className="mb-2 block text-gray-700">
              Phone Number
            </Label>
            <Input
              id="phone"
              name="phoneNumber"
              type="tel"
              value={input.phoneNumber}
              onChange={changEventHandler}
              placeholder="Enter your phone number"
              className="w-full"
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <Label htmlFor="password" className="mb-2 block text-gray-700">
              Password
            </Label>
            <Input
              id="password"
              name="password"
              type="password"
              value={input.password}
              onChange={changEventHandler}
              placeholder="Enter your password"
              className="w-full"
            />
          </div>

          {/* Role Selection */}
          <div className="mb-6">
            <Label className="mb-3 block text-gray-700">I am a</Label>
            <RadioGroup className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="role"
                  value="student"
                  id="student"
                  checked={input.role === "student"}
                  onChange={changEventHandler}
                  className="cursor-pointer accent-indigo-600"
                />
                <Label htmlFor="student" className="cursor-pointer font-normal">
                  Student
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="role"
                  value="recruiter"
                  id="recruiter"
                  checked={input.role === "recruiter"}
                  onChange={changEventHandler}
                  className="cursor-pointer accent-indigo-600"
                />
                <Label
                  htmlFor="recruiter"
                  className="cursor-pointer font-normal"
                >
                  Recruiter
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Profile Photo */}
          <div className="mb-6">
            <Label htmlFor="profilePhoto" className="mb-2 block text-gray-700">
              Profile Photo
            </Label>
            <input
              id="profilePhoto"
              type="file"
              onChange={changeFileHandler}
              accept="image/*"
              className="w-full text-sm text-gray-500 file:mr-4 file:rounded-md file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
            />
          </div>

          {
            loading? <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-6"> <Loader2 className="mr-2 h-4 w-4 animate-spin"/>Please Wait</Button>:
            <Button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-6"
          >
            Sign Up
          </Button>
          }

          
          

          {/* Footer */}
          <p className="text-sm text-center text-gray-500 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-indigo-600 hover:underline font-medium"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
