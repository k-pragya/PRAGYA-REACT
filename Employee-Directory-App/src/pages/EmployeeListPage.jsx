import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeList from "../components/EmployeeList";
import EmployeeTable from "../components/EmployeeTable";
import Button from "../components/common/Button";
import { useEmployees } from "../context/EmployeeContext";
 
function EmployeeListPage() {
  const { employees, loading, error, refetch } = useEmployees();
  const navigate= useNavigate();
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [city, setCity] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [view, setView] = useState("card");
 
  // Get unique departments
  const departments = useMemo(() => {
    return [...new Set(employees.map((emp) => emp.department))];
  }, [employees]);
 
  // Get unique cities
  const cities = useMemo(() => {
    return [...new Set(employees.map((emp) => emp.city))];
  }, [employees]);
 
  // Search, Filter and Sort
  const filteredEmployees = useMemo(() => {
    const keyword = search.toLowerCase().trim();
    return employees.filter((employee) => {
        const matchesSearch =
          employee.name.toLowerCase().includes(keyword) ||
          employee.email.toLowerCase().includes(keyword) ||
          employee.department.toLowerCase().includes(keyword) ||
          employee.city.toLowerCase().includes(keyword);
 
        const matchesDepartment = !department || employee.department === department;
        const matchesCity = !city || employee.city === city;
 
        return ( matchesSearch && matchesDepartment && matchesCity );
      })
      .sort((a, b) => {
        const comparison = a.name.localeCompare(b.name);
        return sortOrder === "asc" ? comparison : -comparison;
      });
  }, [employees, search, department, city, sortOrder]);
 
  const clearFilters = () => {
    setSearch("");
    setDepartment("");
    setCity("");
    setSortOrder("asc");
  };
 
  if (loading) {
    return (
      <div className="text-center py-20">
        Loading employees...
      </div>
    );
  }
 
  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-red-600 mb-4">
          {error}
        </p>
 
        <Button onClick={refetch}>
          Retry
        </Button>
      </div>
    );
  }
 
  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-7">
        <div>
          <h2 className="text-2xl font-bold text-[#142B4A]">
            Employee List
          </h2>
 
          <p className="text-gray-600 mt-2">
            Search, filter and manage employees.
          </p>
        </div>
 
        <Button onClick={() => navigate("/employees/new")} > + Add Employee </Button>
      </div>
 
      {/* Search and Filters */}
      <div className="bg-white border border-[#DCC6A1] p-5 rounded-lg mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search employees..."
            className="border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-[#DCC6A1]"
          />
 
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus;ring-[#DCC6A1]"
          >
            <option value="">All Departments</option>
            {departments.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
 
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus;ring-[#DCC6A1]"
          >
            <option value="">All Cities</option>
            {cities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
 
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus;ring-[#DCC6A1]"
          >
            <option value="asc">Name: A to Z</option>
            <option value="desc">Name: Z to A</option>
          </select>
        </div>
 
        <div className="flex justify-between items-center mt-5">
          <p className="text-sm text-gray-600">
            Showing {filteredEmployees.length} of {employees.length} employees
          </p>
 
          <Button
            variant="secondary"
            onClick={clearFilters}
          >
            Clear Filters
          </Button>
        </div>
      </div>
 
      {/* View Selection Buttons */}
      <div className="flex gap-3 mb-5">
 
        <Button
          variant={view === "card" ? "primary" : "secondary"}
          onClick={() => setView("card")}
        >
          Card View
        </Button>
 
        <Button
          variant={view === "table" ? "primary" : "secondary"}
          onClick={() => setView("table")}
        >
          Table View
        </Button>
      </div>
 
      {/* Employee Display */}
      {filteredEmployees.length === 0 ? (
        <div className="bg-white border border-[#DCC6A1] rounded-lg p-10 text-center">
          <h3 className="text-xl font-semibold">
            No Employees Found
          </h3>
 
          <p className="text-gray-500 mt-2">
            Try another search or change your filters.
          </p>
        </div>
      ) : (
        view === "card" ? (
          <EmployeeList employees={filteredEmployees} />
        ) : (
          <EmployeeTable employees={filteredEmployees}/>
        )
      )}
    </div>
  );
}
export default EmployeeListPage;