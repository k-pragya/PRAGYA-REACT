// import { useState ,useEffect} from "react";
// import { useNavigate } from "react-router-dom";
// import { validateEmployee } from "../utils/employeeValidation";
// function EmployeeForm({ 
//   // onAdd
//   onSubmit,
//   initialData,
//   submitLabel = "Register Employee"}) {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     department: "",
//     city: ""
//   });
 
//   const [errors, setErrors] = useState({});
//   const [apiError, setApiError] = useState("");
//   const [submitting, setSubmitting] = useState(false);

//   // Fill form when editing an employee
//   useEffect(() => {
//     if (initialData) {
//       setFormData({
//         name: initialData.name,
//         email: initialData.email,
//         department: initialData.department,
//         city: initialData.city
//       });
//     }
//   }, [initialData]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
 
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value
//     }));
//   };
 
//   const handleSubmit = async(e) => {
//     e.preventDefault();
 
//     const validationErrors = validateEmployee(formData);
//     setErrors(validationErrors);
//     setApiError("");
 
//     if (Object.keys(validationErrors).length > 0) {
//       return;
//     }
 
//     // onAdd({
//     //   id: Date.now(),
//     //   ...formData,
//     //   name: formData.name.trim(),
//     //   email: formData.email.trim(),
//     //   city: formData.city.trim()
//     // });
 
//     // navigate("/employees");
//      try {
//       setSubmitting(true);
//       await onSubmit(formData);
//       navigate("/employees");
//     } catch (error) {
//       setApiError(error.message || "Unable to save employee.");
//     } finally {
//       setSubmitting(false);
//     }
//   };
 
//   const inputClass =
//     "w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500";
 
//   return (
//     <div className="bg-white rounded-xl shadow-md border p-6 md:p-8">
 
//       <h2 className="text-2xl font-bold text-gray-800 mb-2">
//         Employee Registration
//       </h2>
 
//       <p className="text-gray-500 mb-7">
//         Enter employee information below.
//       </p>

//        {apiError && (
//         <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-5">
//           {apiError}
//         </p>
//       )}
 
//       <form onSubmit={handleSubmit} className="space-y-5">
 
//         <div>
//           <label className="block font-medium text-gray-700 mb-2">
//             Employee Name
//           </label>
 
//           <input
//             type="text"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             placeholder="Enter full name"
//             className={inputClass}
//           />
 
//           {errors.name && (
//             <p className="text-red-500 text-sm mt-1">
//               {errors.name}
//             </p>
//           )}
//         </div>
 
//         <div>
//           <label className="block font-medium text-gray-700 mb-2">
//             Email Address
//           </label>
 
//           <input
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             placeholder="Enter email address"
//             className={inputClass}
//           />
 
//           {errors.email && (
//             <p className="text-red-500 text-sm mt-1">
//               {errors.email}
//             </p>
//           )}
//         </div>
 
//         <div>
//           <label className="block font-medium text-gray-700 mb-2">
//             Department
//           </label>
 
//           <select
//             name="department"
//             value={formData.department}
//             onChange={handleChange}
//             className={inputClass}
//           >
//             {initialData?.department &&
// !["IT", "HR", "Finance", "Marketing", "Sales"].includes(initialData.department) && (
//   <option value={initialData.department}>
//     {initialData.department}
//   </option>
// )}
//             <option value="">Select Department</option>
//             <option value="IT">IT</option>
//             <option value="HR">HR</option>
//             <option value="Finance">Finance</option>
//             <option value="Marketing">Marketing</option>
//             <option value="Sales">Sales</option>
//           </select>
 
//           {errors.department && (
//             <p className="text-red-500 text-sm mt-1">
//               {errors.department}
//             </p>
//           )}
//         </div>
 
//         <div>
//           <label className="block font-medium text-gray-700 mb-2">
//             City
//           </label>
 
//           <input
//             type="text"
//             name="city"
//             value={formData.city}
//             onChange={handleChange}
//             placeholder="Enter city"
//             className={inputClass}
//           />
 
//           {errors.city && (
//             <p className="text-red-500 text-sm mt-1">
//               {errors.city}
//             </p>
//           )}
//         </div>
 
//         <div className="flex gap-3 pt-3">
 
//           {/* <button
//             type="submit"
//             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition"
//           >
//             Register Employee
//           </button>
 
//           <button
//             type="button"
//             onClick={() => navigate("/employees")}
//             className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg transition"
//           >
//             Cancel
//           </button> */}
//           <button
//             type="submit"
//             disabled={submitting}
//             className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-3 rounded-lg"
//           >
//             {submitting ? "Saving..." : submitLabel}
//           </button>
 
//           <button
//             type="button"
//             disabled={submitting}
//             onClick={() => navigate("/employees")}
//             className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg"
//           >
//             Cancel
//           </button>
 
//         </div>
 
//       </form>
 
//     </div>
//   );
// }
 
// export default EmployeeForm;


import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Input from "./common/Input";
import Button from "./common/Button";
import { validateEmployee } from "../utils/employeeValidation";
 
function EmployeeForm({
  initialData,
  onSubmit,
  submitLabel = "Add Employee"
}) {
  const navigate = useNavigate();
 
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    city: ""
  });
 
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
 
  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        email: initialData.email || "",
        department: initialData.department || "",
        city: initialData.city || ""
      });
    }
  }, [initialData]);
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
 
    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateEmployee(formData);
    setErrors(validationErrors);
    setSubmitError("");
 
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    try {
      setSubmitting(true);
      await onSubmit({
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim(),
        city: formData.city.trim()
      });
 
      navigate("/employees");
    } catch (error) {
      setSubmitError(
        error.message || "Unable to save employee."
      );
    } finally {
      setSubmitting(false);
    }
  };
 
  return (
    <div className="bg-white rounded-2xl shadow-md p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        {initialData ? "Edit Employee" : "Employee Registration"}
      </h2>
 
      <p className="text-gray-500 mb-7">
        Enter employee information below.
      </p>
 
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Full Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter employee name"
          error={errors.name}
          required
        />
 
        <Input
          label="Email Address"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email address"
          error={errors.email}
          required
        />
 
        <div>
 
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Department *
          </label>
 
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
          >
            <option value="">Select Department</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
          </select>
 
          {errors.department && (
            <p className="text-red-500 text-sm mt-1">
              {errors.department}
            </p>
          )}
        </div>
 
        <Input
          label="City"
          name="city"
          value={formData.city}
          onChange={handleChange}
          placeholder="Enter city"
          error={errors.city}
          required
        />
 
        {submitError && (
          <p className="text-red-600 bg-red-50 p-3 rounded-lg">
            {submitError}
          </p>
        )}
 
        <div className="flex gap-3 pt-3">
 
          <Button
            type="submit"
            disabled={submitting}
          >
            {submitting ? "Saving..." : submitLabel}
          </Button>
 
          <Button
            variant="secondary"
            onClick={() => navigate("/employees")}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
export default EmployeeForm;