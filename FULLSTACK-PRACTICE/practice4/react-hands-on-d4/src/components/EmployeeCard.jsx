import React from "react";

const EmployeeCard = ({
  employee,
  onDelete,
  onUpdate,
}) => {
  console.log(
    "Rendering:",
    employee.name
  );

  return (
    <div
      style={{
        border: "1px solid black",
        margin: "10px",
        padding: "10px",
      }}
    >
      <h3>{employee.name}</h3>

      <p>{employee.department}</p>

      <button
        onClick={() =>
          onUpdate(employee)
        }
      >
        Update
      </button>

      <button
        onClick={() =>
          onDelete(employee.id)
        }
      >
        Delete
      </button>
    </div>
  );
};

export default React.memo(EmployeeCard);