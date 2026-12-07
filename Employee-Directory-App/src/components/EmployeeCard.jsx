// import { Link } from "react-router-dom";
// function EmployeeCard({ employee, onDelete }){
//     return (
//         <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300">
//             <div className="flex items-center gap-4 mb-5">
//                 <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-lg font-bold">
//                 {employee.name.charAt(0)}
//                 </div>
            
//                 <div>
//                     <h3 className="text-lg font-semibold text-gray-800">
//                         {employee.name}
//                     </h3>
//                     <p className="text-sm text-gray-500">
//                         {employee.email}
//                     </p>
//                 </div>
//             </div>

//             <div className="space-y-3">
//                 <div className="flex justify-between items-center">
//                     <span className="text-sm text-gray-500">
//                         Department
//                     </span>
//                     <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
//                         {employee.department}
//                     </span>
//                 </div>

//                 <div className="flex justify-between">
//                     <span className="text-sm text-gray-500">
//                         City
//                     </span>
//                     <span className="text-sm font-medium text-gray-700">
//                         {employee.city}
//                     </span>
//                 </div>
//             </div>

//             <div className="border-t mt-5 pt-4 flex justify-between items-center">
//                  <Link to={`/employees/${employee.id}`}
//                  className="text-blue-600 hover:text-blue-800 font-medium text-sm"
//                  >
//                  View Details →
//                  </Link>
//                   <div className="flex gap-2">
 
//           <Link
//             to={`/employees/${employee.id}/edit`}
//             className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-3 py-2 rounded-lg text-sm"
//           >
//             Edit
//           </Link>
//                  <button onClick={() => onDelete(employee.id)}
//                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm transition"
//                  >
//                 Delete
//                 </button>
//             </div>
//             </div>
//         </div>
//     );
// }
// export default EmployeeCard;

import { memo } from "react";
import { Link } from "react-router-dom";
import { useEmployees } from "../context/EmployeeContext";
 
function EmployeeCard({ employee }) {
  const { removeEmployee } = useEmployees();
  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );
 
    if (!confirmed) return;
    try {
      await removeEmployee(employee.id);
    } catch (error) {
      alert(error.message || "Unable to delete employee.");
    }
  };
 
  return (
    <div className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300">
      <div className="flex items-center gap-4 mb-5">
        <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xl font-bold">
          {employee.name.charAt(0).toUpperCase()}
        </div>
 
        <div>
          <h3 className="text-lg font-semibold text-gray-800">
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
 
          <span className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-xs font-semibold">
            {employee.department}
          </span>
        </div>
 
        <div className="flex justify-between">
          <span className="text-gray-500 text-sm">
            City
          </span>
 
          <span className="text-sm font-medium">
            {employee.city}
          </span>
        </div>
      </div>
 
      <div className="border-t mt-5 pt-4 flex justify-between items-center">
        <Link
          to={`/employees/${employee.id}`}
          className="text-blue-600 font-medium text-sm"
        >
          View Details
        </Link>
 
        <div className="flex gap-2">
          <Link
            to={`/employees/${employee.id}/edit`}
            className="bg-yellow-400 hover:bg-yellow-500 px-3 py-2 rounded-lg text-sm"
          >
            Edit
          </Link>
 
          <button
            onClick={handleDelete}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm"
          >
            Delete
          </button>
 
        </div>
      </div>
    </div>
  );
}
export default memo(EmployeeCard);