// import { Link, useParams } from "react-router-dom";
// import EmployeeForm from "../components/EmployeeForm";
// function EditEmployeePage({ employees, onUpdate }) {
//   const { id } = useParams();
//   const employee = employees.find(
//     (emp) => emp.id === Number(id)
//   );
//   if (!employee) {
//     return (
//       <div className="text-center bg-white rounded-xl p-10">
//         <h2 className="text-2xl font-bold">
//           Employee Not Found
//         </h2>
 
//         <Link
//           to="/employees"
//           className="text-blue-600 inline-block mt-4"
//         >
//           Back to Employees
//         </Link>
//       </div>
//     );
//   }
 
//   return (
//     <div className="max-w-3xl mx-auto">
//       <EmployeeForm
//         initialData={employee}
//         onSubmit={(data) => onUpdate(employee.id, data)}
//         submitLabel="Update Employee"
//       />
//     </div>
//   );
// }
// export default EditEmployeePage;

import { Link, useParams } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import { useEmployees } from "../context/EmployeeContext";
 
function EditEmployeePage() {
  const { id } = useParams();
  const { employees, editEmployee, loading } = useEmployees();
 
  if (loading) {
    return <p className="text-center py-10">Loading...</p>;
  }
  const employee = employees.find(
    (emp) => emp.id === Number(id)
  );
 
  if (!employee) {
    return (
      <div className="text-center p-10 bg-white rounded-xl">
        <h2 className="text-2xl font-bold">
          Employee Not Found
        </h2>
 
        <Link
          to="/employees"
          className="text-blue-600 mt-4 inline-block"
        >
          Back to Employees
        </Link>
      </div>
    );
  }
 
  return (
    <div className="max-w-3xl mx-auto">
      <EmployeeForm
        initialData={employee}
        onSubmit={(data) => editEmployee(employee.id, data)}
        submitLabel="Update Employee"
      />
    </div>
  );
} 
export default EditEmployeePage;