import EmployeeForm from "../components/EmployeeForm";
import { useEmployees } from "../context/EmployeeContext";
 
function AddEmployeePage() {
  const { addEmployee } = useEmployees();
  return (
    <div className="max-w-3xl mx-auto">
      <EmployeeForm
        onSubmit={addEmployee}
        submitLabel="Register Employee"
      />
    </div>
  );
}
export default AddEmployeePage;