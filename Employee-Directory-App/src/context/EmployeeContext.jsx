// import {
//  createContext,
//  useContext,
//  useReducer,
//  useEffect,
//  useCallback,
//  useMemo
// } from "react";
// import employeeReducer, {
//  initialState
// } from "../reducers/employeeReducer";
// import useFetch from "../hooks/useFetch";
// import {
//  getEmployees,
//  createEmployee,
//  updateEmployee,
//  deleteEmployee
// } from "../services/employeeService";

// const EmployeeContext = createContext(null);

// export function EmployeeProvider({ children }) { 
//  const [state, dispatch] = useReducer(
//  employeeReducer,
//  initialState
//  );
//  const {
//  data,
//  loading,
//  error,
//  refetch
//  } = useFetch(getEmployees);
//  // Store fetched employees in reducer
//  useEffect(() => {
//  if (!loading && !error) {
//  dispatch({
//  type: "SET_EMPLOYEES",
//  payload: data
//  });
//  }
//  }, [data, loading, error]);
 
//  // Add employee
//  const addEmployee = useCallback(async (employee) => {
//  const newEmployee = await createEmployee(employee);
//  dispatch({
//  type: "ADD_EMPLOYEE",
//  payload: newEmployee
//  });
//  }, []);
 
//  // Update employee
//  const editEmployee = useCallback(async (id, employee) => {
//  const updatedEmployee = await updateEmployee(
//  id,
//  employee
//  );
//  dispatch({
//  type: "UPDATE_EMPLOYEE",
//  payload: updatedEmployee
//  });
//  }, []);
 
//  // Delete employee
//  const removeEmployee = useCallback(async (id) => {
//  await deleteEmployee(id);
//  dispatch({
//  type: "DELETE_EMPLOYEE",
//  payload: id
//  });
//  }, []);
 
//  const contextValue = useMemo(() => ({
//  employees: state.employees,
//  loading,
//  error: error || state.error,
//  addEmployee,
//  editEmployee,
//  removeEmployee,
//  refetch
//  }), [
//  state.employees,
//  state.error,
//  loading,
//  error,
//  addEmployee,
//  editEmployee,
//  removeEmployee,
//  refetch
//  ]);

//  return (
//  <EmployeeContext.Provider value={contextValue}>
//  {children}
//  </EmployeeContext.Provider>
//  );
// }
 
// // Custom Context Hook
// export function useEmployees() {
//  const context = useContext(EmployeeContext);
//  if (!context) {
//  throw new Error(
//  "useEmployees must be used inside EmployeeProvider"
//  );
//  }
//  return context;
// }
 
import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useMemo,
  useState
} from "react";
 
import employeeReducer, {
  initialState
} from "../reducers/employeeReducer";
import useFetch from "../hooks/useFetch";
 
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee
} from "../services/employeeService";
 
import {
  getStoredEmployees,
  saveEmployees,
  hasStoredEmployees
} from "../utils/storage";
 
const EmployeeContext = createContext(null);
export function EmployeeProvider({ children }) {
 
  // Initialize employee state from Local Storage
  const [state, dispatch] = useReducer(
    employeeReducer,
    initialState,
    (initial) => ({
      ...initial,
      employees: getStoredEmployees()
    })
  );
 
  const [isInitialized, setIsInitialized] = useState(false);
 
  const {
    data,
    loading,
    error,
    refetch
  } = useFetch(getEmployees);
 
  // Load API data only if Local Storage has no saved data
  useEffect(() => {
 
    if (!loading && !error) {
      const savedEmployees = getStoredEmployees();
      if(savedEmployees.length === 0){
        dispatch({
          type: "SET_EMPLOYEES",
          payload: data || []
        });
      }
      setIsInitialized(true);
    }
  }, [data, loading, error]);
 
  // Automatically save employee state to Local Storage
  useEffect(() => {
    if (isInitialized) {
      saveEmployees(state.employees);
    }
  }, [state.employees, isInitialized]);
 
  // Add employee
  const addEmployee = useCallback(async (employee) => {
    const newEmployee = await createEmployee(employee);
    dispatch({
      type: "ADD_EMPLOYEE",
      payload: newEmployee
    });
  }, []);
 
  // Edit employee
  const editEmployee = useCallback(async (id, employee) => {
    const updatedEmployee = await updateEmployee(
      id,
      employee
    );
    dispatch({
      type: "UPDATE_EMPLOYEE",
      payload: updatedEmployee
    });
  }, []);
 
  // Delete employee
  const removeEmployee = useCallback(async (id) => {
    await deleteEmployee(id);
    dispatch({
      type: "DELETE_EMPLOYEE",
      payload: id
    });
  }, []);
 
  const contextValue = useMemo(() => ({
    employees: state.employees,
    loading,
    error: error || state.error,
    addEmployee,
    editEmployee,
    removeEmployee,
    refetch
  }), [
    state.employees,
    state.error,
    loading,
    error,
    addEmployee,
    editEmployee,
    removeEmployee,
    refetch
  ]);
 
  return (
    <EmployeeContext.Provider value={contextValue}>
      {children}
    </EmployeeContext.Provider>
  );
}
 
// Custom Context Hook
export function useEmployees() {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error(
      "useEmployees must be used inside EmployeeProvider"
    );
  }
  return context;
}
 