import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ArrowLeft, Loader2 } from "lucide-react"; // ✅ Added Loader2
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { COMPANY_API_ENDPOINT } from "@/utils/constant";
import { toast } from "sonner";
import { useSelector, useDispatch } from "react-redux"; // ✅ Added useDispatch
import { setSingleCompany } from "@/redux/companySlice"; // ✅ Import action

const CompanySetup = () => {
 
  const navigate = useNavigate();
  const params = useParams();
  const dispatch = useDispatch(); // ✅ Initialize dispatch
  
  const { singleCompany } = useSelector((store) => store.company);
  const [loading, setLoading] = useState(false);

  const [input, setInput] = useState({
    name: "",
    description: "",
    website: "",
    location: "",
    file: null,
  });

  // ✅ Fetch company from backend if not in Redux (e.g., on page refresh)
  useEffect(() => {
    const fetchSingleCompany = async () => {
      try {
        const res = await axios.get(`${COMPANY_API_ENDPOINT}/get/${params.id}`, {
          withCredentials: true,
        });
        if (res.data.success) {
          dispatch(setSingleCompany(res.data.company));
        }
      } catch (error) {
        console.log("Error fetching company:", error);
      }
    };

    if (!singleCompany || singleCompany._id !== params.id) {
      fetchSingleCompany();
    }
  }, [params.id, dispatch, singleCompany]);

  // ✅ Populate the form when singleCompany is available
  useEffect(() => {
    if (singleCompany) {
      setInput({
        name: singleCompany.companyName || "",
        description: singleCompany.description || "",
        website: singleCompany.website || "",
        location: singleCompany.location || "",
        file: null,
      });
    }
  }, [singleCompany]);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const changeFileHandler = (e) => {
    const file = e.target.files?.[0];
    setInput({ ...input, file });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("companyName", input.name); 
    formData.append("description", input.description);
    formData.append("website", input.website);
    formData.append("location", input.location);

    if (input.file) {
      formData.append("file", input.file);
    }
    
    try {
      setLoading(true);
      const res = await axios.put(
        `${COMPANY_API_ENDPOINT}/update/${params.id}`,
        formData,
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success(res.data.message || "Company details updated successfully!" );
        navigate("/admin/companies");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Failed to update company");
    } finally {
      setLoading(false);
    }
  }; 
  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar />

      <div className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          
          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-100">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate("/admin/companies")}
              className="rounded-full"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Company Setup
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Add your company details below.
              </p>
            </div>
          </div>

          <form className="grid gap-6" onSubmit={submitHandler}>
            <div className="grid gap-2">
              <Label htmlFor="name" className="text-gray-700 font-medium">
                Company Name
              </Label>
              <Input
                id="name"
                type="text"
                name="name"
                placeholder="e.g. Acme Corp"
                value={input.name}
                onChange={changeEventHandler}
                className="h-11 bg-gray-50 focus:bg-white transition-colors"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description" className="text-gray-700 font-medium">
                Description
              </Label>
              <Input
                id="description"
                type="text"
                name="description"
                placeholder="Tell us about your company..."
                value={input.description}
                onChange={changeEventHandler}
                className="h-11 bg-gray-50 focus:bg-white transition-colors"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="grid gap-2">
                <Label htmlFor="website" className="text-gray-700 font-medium">
                  Website
                </Label>
                <Input
                  id="website"
                  type="text"
                  name="website"
                  placeholder="https://example.com"
                  value={input.website}
                  onChange={changeEventHandler}
                  className="h-11 bg-gray-50 focus:bg-white transition-colors"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="location" className="text-gray-700 font-medium">
                  Location
                </Label>
                <Input
                  id="location"
                  type="text"
                  name="location"
                  placeholder="e.x- Mumbai, Odisha"
                  value={input.location}
                  onChange={changeEventHandler}
                  className="h-11 bg-gray-50 focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="file" className="text-gray-700 font-medium">
                Company Logo
              </Label>
              <Input
                id="file"
                type="file"
                accept="image/*"
                onChange={changeFileHandler}
                className="h-11 pt-1.5 bg-gray-50 cursor-pointer file:mr-4 file:rounded-md file:border-0 file:bg-indigo-50 file:px-4 file:py-1.5 file:text-sm file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100 transition-colors"
              />
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-gray-100">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
                className="h-11 px-6 rounded-lg font-medium hover:bg-gray-100"
              >
                Cancel
              </Button>

              {loading ? (
                <Button
                  type="button"
                  disabled
                  className="h-11 px-6 rounded-lg bg-indigo-600/50 text-white font-medium"
                >
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please Wait
                </Button>
              ) : (
                <Button
                  type="submit"
                  className="h-11 px-6 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-md shadow-indigo-600/20"
                >
                  Save Company
                </Button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CompanySetup;