import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { RadioGroup } from "@/components/ui/radio-group";
import {toast} from "sonner";
import axios from "axios";
import { USER_API_ENDPOINT } from "@/utils/constant";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setLoading,setUser } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";
import store from "@/redux/store";


const Login = () => {
  const navigate = useNavigate();
  const dispatch=useDispatch();
  const {loading,user}=useSelector(store=> store.auth);
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "",
  });
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const submitHandler = async (e) => {
    e.preventDefault();
    
    try {
      dispatch(setLoading(true))
      const res = await axios.post(`${USER_API_ENDPOINT}/login`, input, {
        withCredentials: true,
      });
      if(res.data.success){
        dispatch(setUser(res.data.user));
          navigate("/");

        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Login failed");
    }
    finally{
      dispatch(setLoading(false))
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
            <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>
            <p className="text-sm text-gray-500 mt-2">
              Login to continue to HireHub
            </p>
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
              placeholder="Enter your email"
              value={input.email}
              onChange={changeEventHandler}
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
              onChange={changeEventHandler}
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
                  onChange={changeEventHandler}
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
                  onChange={changeEventHandler}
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

          
            {
              loading ? <Button type="button"  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-6"> <Loader2 className="mr-2 h-4 w-4 animate-spin"/> Please Wait</Button>:
            
          <Button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-6"
          >
            Login
          </Button>
            }
          

          

          {/* Footer */}
          <p className="text-sm text-center text-gray-500 mt-6">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-indigo-600 hover:underline font-medium"
            >
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
