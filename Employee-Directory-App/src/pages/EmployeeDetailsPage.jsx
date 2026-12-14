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
    return (
    <div className="text-center bg-white p-8 rounded-lg">
       <h2 className="text-xl font-bold">Employee Not Found</h2>;
       <Link to="/employees" className="text-[#142B4A] underline mt-3 inline block">
          Back to Employees
       </Link>
    </div>
    );    
  }
 
  return (
    <div className="max-w-2xl mx-auto bg-white border border-[#DCC6A1] rounded-lg p-7">
      <h2 className="text-2xl font-bold text-[#142B4A] mb-6">
        Employee Details
      </h2>
 
      <div className="bg-[#F7F4ED] rounded-md p-5 space-y-4">
        <p><strong>Name:</strong> {employee.name}</p>
        <p><strong>Email:</strong> {employee.email}</p>
        <p><strong>Department:</strong> {employee.department}</p>
        <p><strong>City:</strong> {employee.city}</p>
      </div>
      <div className="flex gap-3 mt-6">
         <Link
            to={`/employees/${employee.id}/edit`}
            className="bg-[#142B4A] text-white px-5 py-2 rounded-md hover:bg-[#203D60]"
         >
            Edit Employee
         </Link>
 
         <Link
           to="/employees"
           className="bg-[#DCC6A1] text-[#142B4A] px-5 py-2 rounded-md hover:bg-[#CEB58C]"
         >
           Back
         </Link>
      </div>
    </div>
  );
}
export default EmployeeDetailsPage;