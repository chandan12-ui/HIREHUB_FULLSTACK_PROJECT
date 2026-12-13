import React from "react";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { useSelector, useDispatch } from "react-redux"; // ✅ Added
import { setSelectedFilters } from "@/redux/jobSlice"; // ✅ Added

const filterData = [
  {
    filterType: "Location",
    array: ["Delhi NCR", "Bangalore", "Hyderabad", "Bhubaneswar", "Mumbai"],
  },
  {
    filterType: "Industry",
    array: ["Frontend Developer", "Backend Developer", "FullStack Developer"],
  },
  
];

const FilterCard = () => {
  const dispatch = useDispatch();
  
  const { selectedFilters=[] } = useSelector((store) => store.job); 

  const changeHandler = (value, checked) => {
    let newFilters;
    if (checked) {
      newFilters = [...selectedFilters, value];
    } else {
      newFilters = selectedFilters.filter((item) => item !== value);
    }
    dispatch(setSelectedFilters(newFilters)); 
  };

  const clearAllHandler = () => {
    dispatch(setSelectedFilters([])); 
  };

  return (
    <div className="w-full bg-white p-4 rounded-md shadow-sm border border-gray-200">
      <div className="flex items-center justify-between pb-3 border-b border-gray-200">
        <h1 className="font-bold text-lg text-gray-900">Filter Jobs</h1>
        {selectedFilters.length > 0 && (
          <Button
            variant="link"
            onClick={clearAllHandler}
            className="text-sm text-indigo-600 p-0 h-auto"
          >
            Clear all
          </Button>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-4">
        {filterData.map((data, index) => (
          <div key={index}>
            <h1 className="font-semibold text-md text-gray-800 mb-2">
              {data.filterType}
            </h1>
            <div className="flex flex-col gap-2">
              {data.array.map((item, idx) => {
                const itemId = `id${index}-${idx}`;
                return (
                  <div key={idx} className="flex items-center space-x-2">
                    <Checkbox
                      id={itemId}
                      checked={selectedFilters.includes(item)}
                      onCheckedChange={(checked) =>
                        changeHandler(item, checked)
                      }
                      className="accent-indigo-600"
                    />
                    <Label
                      htmlFor={itemId}
                      className="text-sm font-normal text-gray-600 cursor-pointer"
                    >
                      {item}
                    </Label>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterCard;