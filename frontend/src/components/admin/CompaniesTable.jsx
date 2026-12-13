import React, { useEffect, useState } from "react";
import {
  Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow,
} from "../ui/table";
import { Avatar, AvatarImage, AvatarFallback } from "../ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, MoreHorizontal } from "lucide-react";
import { useSelector, useDispatch } from "react-redux"; // ✅ Added useDispatch
import { useNavigate } from "react-router-dom"; 
import { setSingleCompany } from "@/redux/companySlice"; // ✅ Import action

const CompaniesTable = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch(); // ✅ Initialize dispatch
  
  const { companies, searchCompanyByText } = useSelector((store) => store.company);

  const [filterCompany, setFilterCompany] = useState(companies);

  useEffect(() => {
    const filteredCompany = companies && companies.filter((company) => {
      if (!searchCompanyByText) return true;
      return company?.companyName?.toLowerCase().includes(searchCompanyByText.toLowerCase());
    });
    setFilterCompany(filteredCompany);
  }, [companies, searchCompanyByText]);

  if (!companies || companies.length === 0) {
    return (
      <div className="mt-6 border rounded-xl bg-white shadow-sm p-8 text-center text-gray-500">
        No companies created yet.
      </div>
    );
  }

  const handleEditClick = (company) => {
    dispatch(setSingleCompany(company)); // ✅ Save to Redux first
    navigate(`/admin/companies/${company._id}`); // ✅ Then navigate
  };

  return (
    <div className="mt-6 border rounded-xl bg-white shadow-sm overflow-hidden">
      <Table>
        <TableCaption className="mb-4">A list of your registered companies</TableCaption>
        <TableHeader className="bg-gray-50">
          <TableRow>
            <TableHead className="font-semibold">Logo</TableHead>
            <TableHead className="font-semibold">Name</TableHead>
            <TableHead className="font-semibold">Date</TableHead>
            <TableHead className="text-right font-semibold">Action</TableHead>
          </TableRow>
        </TableHeader>
        
        <TableBody>
          {filterCompany.map((company) => (
            <TableRow key={company._id}>
              <TableCell>
                <Avatar className="h-10 w-10 border">
                  <AvatarImage src={company.logo || "https://github.com/shadcn.png"} alt={company.companyName} />
                  <AvatarFallback>{company.companyName?.charAt(0) || "C"}</AvatarFallback>
                </Avatar>
              </TableCell>
              <TableCell className="font-medium">{company.companyName}</TableCell>
              <TableCell className="text-gray-500">
                {new Date(company.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric"
                  })}
              </TableCell>
              <TableCell className="text-right">
                <Popover>
                  <PopoverTrigger nativeButton={false} render={<div className="cursor-pointer p-2 hover:bg-gray-100 rounded-md inline-block" />}>
                    <MoreHorizontal className="h-5 w-5 text-gray-600" />
                  </PopoverTrigger>
                  <PopoverContent className="w-32 p-2" align="end">
                    <div 
                      onClick={() => handleEditClick(company)} 
                      className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md cursor-pointer text-sm font-medium text-gray-700"
                    >
                      <Edit2 className="h-4 w-4" />
                      <span>Edit</span>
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

export default CompaniesTable;