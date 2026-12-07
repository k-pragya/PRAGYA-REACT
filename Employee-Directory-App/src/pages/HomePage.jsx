// import { Link } from "react-router-dom";
// function HomePage({ employees, loading }) {
//   return (
//     <div className="space-y-8">
//       <div className="bg-gradient-to-r from-blue-700 to-indigo-600 text-white rounded-2xl p-8 md:p-12">
 
//         <h2 className="text-3xl md:text-4xl font-bold mb-4">
//           Welcome to Employee Management System
//         </h2>
 
//         <p className="text-blue-100 text-lg mb-7">
//           Manage, search and view your employee information in one place.
//         </p>
 
//         <div className="flex flex-wrap gap-3">
 
//           <Link
//             to="/employees"
//             className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
//           >
//             View Employees
//           </Link>
 
//           <Link
//             to="/employees/new"
//             className="bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-950 transition"
//           >
//             + Add Employee
//           </Link>
 
//         </div>
//       </div>
 
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
 
//         <div className="bg-white p-6 rounded-xl shadow-sm border">
//           <p className="text-gray-500">Total Employees</p>
//           <h3 className="text-3xl font-bold text-blue-700 mt-2">
//             {loading ? "..." : employees.length}
//           </h3>
//         </div>
 
//         <div className="bg-white p-6 rounded-xl shadow-sm border">
//           <p className="text-gray-500">Departments</p>
//           <h3 className="text-3xl font-bold text-indigo-600 mt-2">
//             {loading
//               ? "..."
//               : new Set(employees.map((emp) => emp.department)).size}
//           </h3>
//         </div>
 
//         <div className="bg-white p-6 rounded-xl shadow-sm border">
//           <p className="text-gray-500">Cities</p>
//           <h3 className="text-3xl font-bold text-cyan-600 mt-2">
//             {loading
//               ? "..."
//               : new Set(employees.map((emp) => emp.city)).size}
//           </h3>
//         </div>
 
//       </div>
//     </div>
//   );
// } 
// export default HomePage;

import { Link } from "react-router-dom";
import { useEmployees } from "../context/EmployeeContext";
 
function HomePage() {
  const { employees, loading, error, refetch } = useEmployees();
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-10 rounded-2xl">
 
        <h1 className="text-3xl font-bold">
          Employee Management System
        </h1>
 
        <p className="mt-3 text-blue-100">
          Manage your employee information in one place.
        </p>
 
        <Link
          to="/employees"
          className="inline-block mt-6 bg-white text-blue-700 px-5 py-3 rounded-lg font-semibold"
        >
          View Employees
        </Link>
 
      </div>
 
      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-lg">
          {error}
          <button onClick={refetch} className="ml-4 underline">
            Retry
          </button>
        </div>
      )}
 
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
 
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-gray-500">Total Employees</p>
 
          <h2 className="text-3xl font-bold mt-3">
            {loading ? "..." : employees.length}
          </h2>
        </div>
 
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-gray-500">Departments</p>
 
          <h2 className="text-3xl font-bold mt-3">
            {loading ? "..." : new Set(employees.map(e => e.department)).size}
          </h2>
        </div>
 
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-gray-500">Cities</p>
 
          <h2 className="text-3xl font-bold mt-3">
            {loading ? "..." : new Set(employees.map(e => e.city)).size}
          </h2>
        </div>
 
      </div>
    </div>
  );
}
export default HomePage;