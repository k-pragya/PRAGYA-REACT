// import { Link, useParams } from "react-router-dom";
// function EmployeeDetailsPage({ employees }) {
//   const { id } = useParams();
//   const employee = employees.find(
//     (emp) => emp.id === Number(id)
//   );
 
//   if (!employee) {
//     return (
//       <div className="bg-white rounded-xl p-10 text-center">
//         <h2 className="text-2xl font-bold text-gray-800">
//           Employee Not Found
//         </h2>
 
//         <Link
//           to="/employees"
//           className="inline-block mt-5 text-blue-600 hover:underline"
//         >
//           Back to Employees
//         </Link>
//       </div>
//     );
//   }
 
//   return (
//     <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-md border p-8">
//       <div className="flex flex-col items-center text-center mb-8">
//         <div className="w-24 h-24 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-4xl font-bold">
//           {employee.name.charAt(0).toUpperCase()}
//         </div>
 
//         <h2 className="text-3xl font-bold text-gray-800 mt-4">
//           {employee.name}
//         </h2>
 
//         <p className="text-gray-500">
//           {employee.department}
//         </p>
//       </div>
//       <div className="space-y-5">
//         <div className="border-b pb-4">
//           <p className="text-sm text-gray-500">Employee ID</p>
//           <p className="font-semibold text-gray-800">
//             {employee.id}
//           </p>
//         </div>
 
//         <div className="border-b pb-4">
//           <p className="text-sm text-gray-500">Email</p>
//           <p className="font-semibold text-gray-800">
//             {employee.email}
//           </p>
//         </div>
 
//         <div className="border-b pb-4">
//           <p className="text-sm text-gray-500">Department</p>
//           <p className="font-semibold text-gray-800">
//             {employee.department}
//           </p>
//         </div>
 
//         <div className="border-b pb-4">
//           <p className="text-sm text-gray-500">City</p>
//           <p className="font-semibold text-gray-800">
//             {employee.city}
//           </p>
//         </div>
 
//       </div>
 
//       <Link
//         to="/employees"
//         className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
//       >
//         Back to Employee List
//       </Link>
 
//     </div>
//   );
// }
// export default EmployeeDetailsPage;

import { Link, useParams } from "react-router-dom";
import { useEmployees } from "../context/EmployeeContext";
 
function EmployeeDetailsPage() {
  const { id } = useParams();
  const { employees, loading } = useEmployees();
 
  if (loading) {
    return <p className="text-center py-10">Loading...</p>;
  }
 
  const employee = employees.find(
    (emp) => emp.id === Number(id)
  );
 
  if (!employee) {
    return <h2>Employee Not Found</h2>;
  }
 
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-8">
      <h2 className="text-2xl font-bold mb-6">
        Employee Details
      </h2>
 
      <div className="space-y-4">
        <p><strong>Name:</strong> {employee.name}</p>
        <p><strong>Email:</strong> {employee.email}</p>
        <p><strong>Department:</strong> {employee.department}</p>
        <p><strong>City:</strong> {employee.city}</p>
      </div>
 
      <Link
        to={`/employees/${employee.id}/edit`}
        className="inline-block mt-7 bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        Edit Employee
      </Link>
 
      <Link
        to="/employees"
        className="inline-block mt-7 ml-3 text-blue-600"
      >
        Back
      </Link>
    </div>
  );
}
export default EmployeeDetailsPage;