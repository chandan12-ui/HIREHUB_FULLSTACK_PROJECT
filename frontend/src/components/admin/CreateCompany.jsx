import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { COMPANY_API_ENDPOINT } from "@/utils/constant";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { setSingleCompany } from "@/redux/companySlice";

const CreateCompany = () => {
  const navigate = useNavigate();
  const dispatch=useDispatch();

  const [companyName,setCompmnyName]=useState();

  const registerNewCompany=async()=>{
    try {
      const res= await axios.post(`${COMPANY_API_ENDPOINT}/register`,{companyName},{
        headers:{
          'Content-Type':'application/json'
        },withCredentials:true
      })
      if(res.data?.success){
        dispatch(setSingleCompany(res.data.company));
        toast.success(res.data?.message);
        const companyId=res?.data?.company?._id;
        navigate(`/admin/companies/${companyId}`)
      }
      
    } catch (error) {
      console.log("FULL ERROR:", error.response?.data); 
  toast.error(error.response?.data?.message || "Failed to create company");
      
    }
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar />

      <div className="flex items-center justify-center px-4 py-20">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          
          {/* Header Section */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900">
              Your Company Name
            </h1>
            <p className="text-sm text-gray-500 mt-2">
              What would you like to give your company name? You can change this later.
            </p>
          </div>

          {/* Form Section */}
          <div className="grid gap-3 mb-8">
            <Label htmlFor="companyName" className="text-gray-700 font-medium">
              Company Name
            </Label>
            <Input 
              id="companyName"
              type="text" 
              placeholder="Ex- Google, Microsoft, Amazon" 
              className="h-11 bg-gray-50 focus:bg-white focus-visible:ring-2 focus-visible:ring-indigo-600 transition-colors"
              onChange={(e)=>setCompmnyName(e.target.value)}
            />
          </div>

         
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
            <Button 
              variant="outline" 
              onClick={() => navigate("/admin/companies")}
              className="h-11 px-6 rounded-lg font-medium hover:bg-gray-100"
            >
              Cancel
            </Button>
            <Button 
            onClick={registerNewCompany}
              className="h-11 px-6 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-md shadow-indigo-600/20"
            >
              Continue
            </Button>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default CreateCompany;