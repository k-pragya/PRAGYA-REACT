import {
  useContext,
  useMemo,
  useCallback,
} from "react";

import { EmployeeContext } from "../context/EmployeeContext";
import EmployeeCard from "./EmployeeCard";

const EmployeeList = ({
  searchTerm,
}) => {
  const { employees, dispatch } =
    useContext(EmployeeContext);

  const filteredEmployees =
    useMemo(() => {
      console.log(
        "Filtering Employees"
      );

      return employees.filter((emp) =>
        emp.name
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          )
      );
    }, [employees, searchTerm]);

  const handleDelete =
    useCallback(
      (id) => {
        dispatch({
          type: "DELETE_EMPLOYEE",
          payload: id,
        });
      },
      [dispatch]
    );

  const handleUpdate =
    useCallback(
      (employee) => {
        const updatedEmployee = {
          ...employee,
          name:
            employee.name +
            " Updated",
        };

        dispatch({
          type: "UPDATE_EMPLOYEE",
          payload: updatedEmployee,
        });
      },
      [dispatch]
    );

  return (
    <>
      {filteredEmployees.map(
        (employee) => (
          <EmployeeCard
            key={employee.id}
            employee={employee}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
          />
        )
      )}
    </>
  );
};

export default EmployeeList;