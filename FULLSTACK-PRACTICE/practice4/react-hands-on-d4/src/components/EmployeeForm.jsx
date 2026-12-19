import { useState, useContext } from "react";
import { EmployeeContext } from "../context/EmployeeContext";

const EmployeeForm = () => {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");

  const { dispatch } = useContext(EmployeeContext);

  const handleSubmit = (e) => {
    e.preventDefault();

    const employee = {
      id: Date.now(),
      name,
      department,
    };

    dispatch({
      type: "ADD_EMPLOYEE",
      payload: employee,
    });

    setName("");
    setDepartment("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <input
        placeholder="Department"
        value={department}
        onChange={(e) =>
          setDepartment(e.target.value)
        }
      />

      <button type="submit">
        Add Employee
      </button>
    </form>
  );
};

export default EmployeeForm;