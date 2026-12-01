import {
  useEffect,
  useContext,
} from "react";

import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import SearchBar from "./components/SearchBar";

import {
  EmployeeContext,
} from "./context/EmployeeContext";

import useFetch from "./hooks/useFetch";
import useLocalStorage from "./hooks/useLocalStorage";

import {
  getEmployees,
} from "./services/employeeService";

function App() {
  const {
    dispatch,
  } = useContext(
    EmployeeContext
  );

  const [
    searchTerm,
    setSearchTerm,
  ] = useLocalStorage(
    "searchTerm",
    ""
  );

  const {
    data,
    loading,
    error,
  } = useFetch(
    getEmployees
  );

  useEffect(() => {
    if (data.length > 0) {
      dispatch({
        type:
          "SET_EMPLOYEES",
        payload: data,
      });
    }
  }, [data, dispatch]);

  if (loading)
    return <h2>Loading...</h2>;

  if (error)
    return <h2>{error}</h2>;

  return (
    <>
      <h1>
        Employee Directory
      </h1>

      <EmployeeForm />

      <SearchBar
        searchTerm={
          searchTerm
        }
        setSearchTerm={
          setSearchTerm
        }
      />

      <EmployeeList
        searchTerm={
          searchTerm
        }
      />
    </>
  );
}

export default App;