import { Link } from "react-router-dom";
import { useEmployees } from "../context/EmployeeContext";
 
function HomePage() {
  const { employees, loading, error, refetch } = useEmployees();
  return (
    <div className="space-y-8">
      <div className="bg-[#142B4A] text-white p-8 rounded-lg">
 
        <h1 className="text-3xl font-bold">
          Employee Management System
        </h1>
 
        <p className="mt-3 text-gray-200">
          Manage your employee information in one place.
        </p>
 
        <Link
          to="/employees"
          className="inline-block mt-6 bg-[#DCC6A1] text-[#142B4A] px-5 py-2 rounded-md font-medium hover:bg-[#CEB58C]"
        >
          View Employees
        </Link>
 
      </div>
 
      {error && (
        <div className="bg-red-100 text-red-700 p-4 rounded-md">
          {error}
          <button onClick={refetch} className="ml-4 underline">
            Retry
          </button>
        </div>
      )}
 
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
 
        <div className="bg-white border border-[#DCC6A1] rounded-lg p-6">
          <p className="text-gray-600">Total Employees</p>
 
          <h2 className="text-3xl font-bold mt-3 text-[#142B4A]">
            {loading ? "..." : employees.length}
          </h2>
        </div>
 
        <div className="bg-white border border-[#DCC6A1] rounded-lg p-6">
          <p className="text-gray-600">Departments</p>
 
          <h2 className="text-3xl font-bold mt-3 text-[#142B4A]">
            {loading ? "..." : new Set(employees.map(e => e.department)).size}
          </h2>
        </div>
 
        <div className="bg-white border border-[#DCC6A1] rounded-lg p-6">
          <p className="text-gray-600">Cities</p>
 
          <h2 className="text-3xl font-bold mt-3 text-[#142B4A]">
            {loading ? "..." : new Set(employees.map(e => e.city)).size}
          </h2>
        </div>
 
      </div>
    </div>
  );
}
export default HomePage;