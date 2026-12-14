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
    <div className="max-w-3xl mx-auto bg-white border border-[#DCC6A1] rounded-lg p-6">
      <h2 className="text-2xl font-bold text-[#142B4A] mb-2">
        {initialData ? "Edit Employee" : "Employee Registration"}
      </h2>
 
      <p className="text-gray-600 mb-6">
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
            className="w-full px-3 py-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-[#DCC6A1] outline-none"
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