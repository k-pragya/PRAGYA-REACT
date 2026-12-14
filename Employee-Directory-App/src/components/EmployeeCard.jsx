import { memo } from "react";
import { Link } from "react-router-dom";
import { useEmployees } from "../context/EmployeeContext";
 
function EmployeeCard({ employee }) { 
  const { removeEmployee } = useEmployees();
  const handleDelete = async () => {
    const confirmed = window.confirm( "Are you sure you want to delete this employee?" );
 
    if (!confirmed) return;
    try {
      await removeEmployee(employee.id);
    } catch (error) {
      alert(error.message || "Unable to delete employee.");
    }
  };
 
  return (
    <div className="bg-white border border-[#DCC6A1] rounded-lg p-5 ">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-full bg-[#DCC6A1] text-[#142B4A] flex items-center justify-center text-lg font-bold">
          {employee.name.charAt(0).toUpperCase()}
        </div>
 
        <div>
          <h3 className="text-lg font-semibold text-[#142B4A]">
            {employee.name}
          </h3>
 
          <p className="text-sm text-gray-500">
            {employee.email}
          </p>
        </div>
      </div>
 
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-500 text-sm">
            Department
          </span>
 
          <span className="text-sm font-medium text-[#142B4A]">
            {employee.department}
          </span>
        </div>
 
        <div className="flex justify-between">
          <span className="text-gray-500 text-sm">
            City
          </span>
 
          <span className="text-sm font-medium text-[#142B4A]">
            {employee.city}
          </span>
        </div>
      </div>
 
      <div className="border-t border-gray-200 mt-5 pt-4 flex flex-wrap justify-between items-center gap-3">
        <Link
          to={`/employees/${employee.id}`}
          className="text-[#142B4A] font-medium text-sm hover:underline"
        >
          View Details
        </Link>
 
        <div className="flex gap-2">
          <Link
            to={`/employees/${employee.id}/edit`}
            className="bg-[#DCC6A1] px-3 py-2 rounded-md text-sm text-[#142B4A] hover:bg-[#CEB58C]"
          >
            Edit
          </Link>
 
          <button
            onClick={handleDelete}
            className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg text-sm"
          >
            Delete
          </button>
 
        </div>
      </div>
    </div>
  );
}
export default memo(EmployeeCard);