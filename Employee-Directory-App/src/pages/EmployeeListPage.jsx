// // import { useState } from "react";
// // import EmployeeList from "../components/EmployeeList";
// // import SearchBar from "../components/SearchBar";
 
// // function EmployeeListPage({
// //   employees,
// //   loading,
// //   onDelete
// // }) {
// //   const [search, setSearch] = useState("");
// //   const [department, setDepartment] = useState("");
// //   const [city, setCity] = useState("");
// //   const departments = [
// //     ...new Set(employees.map((emp) => emp.department))
// //   ];
 
// //   const cities = [
// //     ...new Set(employees.map((emp) => emp.city))
// //   ];

// //   const filteredEmployees = employees.filter((employee) => {
// //     const keyword = search.toLowerCase().trim();
 
// //     // return (
// //     //   employee.name.toLowerCase().includes(keyword) ||
// //     //   employee.email.toLowerCase().includes(keyword) ||
// //     //   employee.department.toLowerCase().includes(keyword) ||
// //     //   employee.city.toLowerCase().includes(keyword)
// //     // );

// //    const matchesSearch =
// //       employee.name.toLowerCase().includes(keyword) ||
// //       employee.email.toLowerCase().includes(keyword) ||
// //       employee.department.toLowerCase().includes(keyword) ||
// //       employee.city.toLowerCase().includes(keyword);
 
// //     const matchesDepartment =
// //       department === "" || employee.department === department;
 
// //     const matchesCity =
// //       city === "" || employee.city === city;
 
// //     return matchesSearch && matchesDepartment && matchesCity;
// //   });

// //   return (
// //     <div>
// //       <div className="flex flex-col md:flex-row justify-between md:items-center gap-5 mb-8">
 
// //         <div>
// //           <h2 className="text-3xl font-bold text-gray-800">
// //             Employee List
// //           </h2>
 
// //           <p className="text-gray-500 mt-2">
// //              Search and filter your employees
// //           </p>
// //         </div>
// //         <div className="flex flex-col md:flex-row gap-4">
 
// //         <SearchBar
// //           search={search}
// //           setSearch={setSearch}
// //         />
// //         <select
// //             value={department}
// //             onChange={(e) => setDepartment(e.target.value)}
// //             className="px-4 py-3 bg-white border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
// //           >
// //             <option value="">All Departments</option>
 
// //             {departments.map((item) => (
// //               <option key={item} value={item}>
// //                 {item}
// //               </option>
// //             ))}
// //           </select>
 
// //           <select
// //             value={city}
// //             onChange={(e) => setCity(e.target.value)}
// //             className="px-4 py-3 bg-white border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
// //           >
// //             <option value="">All Cities</option>
 
// //             {cities.map((item) => (
// //               <option key={item} value={item}>
// //                 {item}
// //               </option>
// //             ))}
// //           </select>
 
// //           <button
// //             onClick={() => {
// //               setSearch("");
// //               setDepartment("");
// //               setCity("");
// //             }}
// //             className="bg-gray-200 hover:bg-gray-300 px-4 py-3 rounded-xl"
// //           >
// //             Clear Filters
// //           </button>
 
// //         </div>
// //       </div>
 
// //       {!loading && (
// //         <p className="text-gray-600 mb-5">
// //           Showing <strong>{filteredEmployees.length}</strong> of{" "}
// //           <strong>{employees.length}</strong> employees
// //         </p>
// //       )}
 
// //       {loading ? (
 
// //         <div className="flex flex-col items-center py-20">
// //           <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
 
// //           <p className="text-gray-500 mt-4">
// //             Loading employees...
// //           </p>
// //         </div>
 
// //       ) : filteredEmployees.length === 0 ? (
 
// //         <div className="bg-white rounded-xl p-12 text-center border">
// //           <h3 className="text-xl font-semibold text-gray-700">
// //             No Employees Found
// //           </h3>
 
// //           <p className="text-gray-500 mt-2">
// //             Try another search keyword.
// //           </p>
// //         </div>
 
// //       ) : (
 
// //         <EmployeeList
// //           employees={filteredEmployees}
// //           onDelete={onDelete}
// //         />
 
// //       )}
 
// //     </div>
// //   );
// // }
// // export default EmployeeListPage;


// // import { useState, useMemo } from "react";
// // import EmployeeList from "../components/EmployeeList";
// // import SearchBar from "../components/SearchBar";
// // import { useEmployees } from "../context/EmployeeContext";
 
// // function EmployeeListPage() {
// //   const {
// //     employees,
// //     loading,
// //     error,
// //     refetch
// //   } = useEmployees();
 
// //   const [search, setSearch] = useState("");
// //   const [department, setDepartment] = useState("");
// //   const [city, setCity] = useState("");
 
// //   // Memoized department options
// //   const departments = useMemo(() => {
// //     return [
// //       ...new Set(
// //         employees.map((emp) => emp.department)
// //       )
// //     ];
// //   }, [employees]);
 
// //   // Memoized city options
// //   const cities = useMemo(() => {
// //     return [
// //       ...new Set(
// //         employees.map((emp) => emp.city)
// //       )
// //     ];
// //   }, [employees]);
 
// //   // Memoized search and filter
// //   const filteredEmployees = useMemo(() => {
// //     return employees.filter((employee) => {
// //       const keyword = search.toLowerCase().trim();
// //       const matchesSearch =
// //         employee.name.toLowerCase().includes(keyword) ||
// //         employee.email.toLowerCase().includes(keyword) ||
// //         employee.department.toLowerCase().includes(keyword) ||
// //         employee.city.toLowerCase().includes(keyword);
 
// //       const matchesDepartment =
// //         !department || employee.department === department;
 
// //       const matchesCity =
// //         !city || employee.city === city;
 
// //       return (
// //         matchesSearch &&
// //         matchesDepartment &&
// //         matchesCity
// //       );
// //     });
// //   }, [employees, search, department, city]);
 
// //   const clearFilters = () => {
// //     setSearch("");
// //     setDepartment("");
// //     setCity("");
// //   };
 
// //   if (loading) {
// //     return (
// //       <div className="text-center py-20">
// //         <p className="text-blue-600 text-lg font-medium">
// //           Loading employees...
// //         </p>
// //       </div>
// //     );
// //   }
 
// //   if (error) {
// //     return (
// //       <div className="bg-white rounded-xl p-10 text-center">
 
// //         <p className="text-red-600 mb-4">
// //           {error}
// //         </p>
 
// //         <button
// //           onClick={refetch}
// //           className="bg-blue-600 text-white px-5 py-2 rounded-lg"
// //         >
// //           Retry
// //         </button>
 
// //       </div>
// //     );
// //   }
 
// //   return (
// //     <div>
// //       <h2 className="text-3xl font-bold text-gray-800">
// //         Employee List
// //       </h2>
 
// //       <p className="text-gray-500 mt-2 mb-6">
// //         Manage and search your employees
// //       </p>
 
// //       <div className="flex flex-col md:flex-row gap-4 mb-6">
 
// //         <SearchBar
// //           search={search}
// //           setSearch={setSearch}
// //         />

// //         <select
// //           value={department}
// //           onChange={(e) => setDepartment(e.target.value)}
// //           className="px-4 py-3 border rounded-xl bg-white"
// //         >
// //           <option value="">All Departments</option>
 
// //           {departments.map((item) => (
// //             <option key={item} value={item}>
// //               {item}
// //             </option>
// //           ))}
// //         </select>
 
// //         <select
// //           value={city}
// //           onChange={(e) => setCity(e.target.value)}
// //           className="px-4 py-3 border rounded-xl bg-white"
// //         >
// //           <option value="">All Cities</option>
 
// //           {cities.map((item) => (
// //             <option key={item} value={item}>
// //               {item}
// //             </option>
// //           ))}
// //         </select>
 
// //         <button
// //           onClick={clearFilters}
// //           className="bg-gray-200 hover:bg-gray-300 px-4 py-3 rounded-xl"
// //         >
// //           Clear Filters
// //         </button>
 
// //       </div>
 
// //       <p className="text-gray-600 mb-5">
// //         Showing <strong>{filteredEmployees.length}</strong> of{" "}
// //         <strong>{employees.length}</strong> employees
// //       </p>
 
// //       {filteredEmployees.length === 0 ? (
 
// //         <div className="bg-white rounded-xl p-12 text-center">
// //           <h3 className="text-xl font-semibold">
// //             No Employees Found
// //           </h3>
 
// //           <p className="text-gray-500 mt-2">
// //             Try changing your search or filters.
// //           </p>
// //         </div>
// //       ) : (
// //         <EmployeeList employees={filteredEmployees} />
// //       )}
// //     </div>
// //   );
// // }
// // export default EmployeeListPage;

// import { useState, useMemo } from "react";
// import { useNavigate } from "react-router-dom";
// import EmployeeList from "../components/EmployeeList";
// import EmployeeTable from "../components/EmployeeTable";
// import Button from "../components/common/Button";
// import { useEmployees } from "../context/EmployeeContext";

// function EmployeeListPage() {
//   const {
//     employees,
//     loading,
//     error,
//     refetch
//   } = useEmployees();
//   const navigate = useNavigate();
 
//   const [search, setSearch] = useState("");
//   const [department, setDepartment] = useState("");
//   const [city, setCity] = useState("");
//   const [sortOrder, setSortOrder] = useState("asc");
 
//   // Get unique departments
//   const departments = useMemo(() => {
 
//     return [...new Set(
//       employees.map((emp) => emp.department)
//     )];
 
//   }, [employees]);
 
//   // Get unique cities
//   const cities = useMemo(() => {
 
//     return [...new Set(
//       employees.map((emp) => emp.city)
//     )];
 
//   }, [employees]);
 
//   // Search, Filter and Sort
//   const filteredEmployees = useMemo(() => {
 
//     const keyword = search.toLowerCase().trim();
 
//     return employees
//       .filter((employee) => {
 
//         const matchesSearch =
//           employee.name.toLowerCase().includes(keyword) ||
//           employee.email.toLowerCase().includes(keyword) ||
//           employee.department.toLowerCase().includes(keyword) ||
//           employee.city.toLowerCase().includes(keyword);
 
//         const matchesDepartment =
//           !department ||
//           employee.department === department;
 
//         const matchesCity =
//           !city ||
//           employee.city === city;
 
//         return (
//           matchesSearch &&
//           matchesDepartment &&
//           matchesCity
//         );
 
//       })
//       .sort((a, b) => {
 
//         const comparison = a.name.localeCompare(b.name);
 
//         return sortOrder === "asc"
//           ? comparison
//           : -comparison;
 
//       });
 
//   }, [employees, search, department, city, sortOrder]);
 
//   const clearFilters = () => {
 
//     setSearch("");
//     setDepartment("");
//     setCity("");
//     setSortOrder("asc");
 
//   };
 
//   if (loading) {
//     return (
//       <div className="text-center py-20">
//         Loading employees...
//       </div>
//     );
//   }
 
//   if (error) {
//     return (
//       <div className="text-center py-20">
 
//         <p className="text-red-600 mb-4">
//           {error}
//         </p>
 
//         <Button onClick={refetch}>
//           Retry
//         </Button>
 
//       </div>
//     );
//   }
 
//   return (
//     <div>
 
//       <div className="flex flex-col md:flex-row justify-between gap-4 mb-7">
 
//         <div>
//           <h2 className="text-3xl font-bold text-gray-800">
//             Employee List
//           </h2>
 
//           <p className="text-gray-500 mt-2">
//             Search, filter and manage employees.
//           </p>
//         </div>
 
//         <Button
//           onClick={() => navigate("/employees/new")}
//         >
//           + Add Employee
//         </Button>
 
//       </div>
 
//       {/* Search and Filters */}
 
//       <div className="bg-white p-5 rounded-xl shadow-sm mb-6">
 
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
 
//           <input
//             type="text"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search employees..."
//             className="border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
//           />
 
//           <select
//             value={department}
//             onChange={(e) => setDepartment(e.target.value)}
//             className="border rounded-lg px-4 py-3"
//           >
//             <option value="">All Departments</option>
 
//             {departments.map((item) => (
//               <option key={item} value={item}>
//                 {item}
//               </option>
//             ))}
 
//           </select>
 
//           <select
//             value={city}
//             onChange={(e) => setCity(e.target.value)}
//             className="border rounded-lg px-4 py-3"
//           >
//             <option value="">All Cities</option>
 
//             {cities.map((item) => (
//               <option key={item} value={item}>
//                 {item}
//               </option>
//             ))}
 
//           </select>
 
//           <select
//             value={sortOrder}
//             onChange={(e) => setSortOrder(e.target.value)}
//             className="border rounded-lg px-4 py-3"
//           >
//             <option value="asc">Name: A to Z</option>
//             <option value="desc">Name: Z to A</option>
//           </select>
 
//         </div>
 
//         <div className="flex justify-between items-center mt-5">
 
//           <p className="text-sm text-gray-500">
//             Showing {filteredEmployees.length} of {employees.length} employees
//           </p>
 
//           <Button
//             variant="secondary"
//             onClick={clearFilters}
//           >
//             Clear Filters
//           </Button>
 
//         </div>
 
//       </div>
 
//       {/* Employee Cards */}
 
//       {filteredEmployees.length === 0 ? (
 
//         <div className="bg-white rounded-xl p-12 text-center">
 
//           <h3 className="text-xl font-semibold">
//             No Employees Found
//           </h3>
 
//           <p className="text-gray-500 mt-2">
//             Try another search or change your filters.
//           </p>
 
//         </div>
//       ) : (
//         <EmployeeList employees={filteredEmployees} />
//       )}
//     </div>
//   );
// }
// export default EmployeeListPage;

import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeList from "../components/EmployeeList";
import EmployeeTable from "../components/EmployeeTable";
import Button from "../components/common/Button";
import { useEmployees } from "../context/EmployeeContext";
 
function EmployeeListPage() {
  const {
    employees,
    loading,
    error,
    refetch
  } = useEmployees();
  const navigate= useNavigate();
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [city, setCity] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
 
  // View selection
  const [view, setView] = useState("card");
 
  // Get unique departments
  const departments = useMemo(() => {
    return [...new Set(
      employees.map((emp) => emp.department)
    )];
  }, [employees]);
 
  // Get unique cities
  const cities = useMemo(() => {
    return [...new Set(
      employees.map((emp) => emp.city)
    )];
  }, [employees]);
 
  // Search, Filter and Sort
  const filteredEmployees = useMemo(() => {
    const keyword = search.toLowerCase().trim();
    return employees
      .filter((employee) => {
        const matchesSearch =
          employee.name.toLowerCase().includes(keyword) ||
          employee.email.toLowerCase().includes(keyword) ||
          employee.department.toLowerCase().includes(keyword) ||
          employee.city.toLowerCase().includes(keyword);
 
        const matchesDepartment =
          !department || employee.department === department;
 
        const matchesCity =
          !city || employee.city === city;
 
        return (
          matchesSearch &&
          matchesDepartment &&
          matchesCity
        );
      })
      .sort((a, b) => {
        const comparison = a.name.localeCompare(b.name);
        return sortOrder === "asc"
          ? comparison
          : -comparison;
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
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-7">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">
            Employee List
          </h2>
 
          <p className="text-gray-500 mt-2">
            Search, filter and manage employees.
          </p>
        </div>
 
        <Button
          onClick={() => navigate("/employees/new")}
        >
          + Add Employee
        </Button>
 
      </div>
 
      {/* Search and Filters */}
 
      <div className="bg-white p-5 rounded-xl shadow-sm mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
 
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search employees..."
            className="border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
          />
 
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="border rounded-lg px-4 py-3"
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
            className="border rounded-lg px-4 py-3"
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
            className="border rounded-lg px-4 py-3"
          >
            <option value="asc">Name: A to Z</option>
            <option value="desc">Name: Z to A</option>
          </select>
 
        </div>
 
        <div className="flex justify-between items-center mt-5">
 
          <p className="text-sm text-gray-500">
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
 
      <div className="flex gap-3 mb-6">
 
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
 
        <div className="bg-white rounded-xl p-12 text-center">
 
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