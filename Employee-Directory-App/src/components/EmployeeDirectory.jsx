// import { useState, useEffect } from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import NavBar from "./NavBar";
// import HomePage from "../pages/HomePage";
// import EmployeeListPage from "../pages/EmployeeListPage";
// import EmployeeDetailsPage from "../pages/EmployeeDetailsPage";
// import AddEmployeePage from "../pages/AddEmployeePage";
// import EditEmployeePage from "../pages/EditEmployeePage";
// import NotFoundPage from "../pages/NotFoundPage";
 
// import {
//   getEmployees,
//   createEmployee,
//   updateEmployee,
//   deleteEmployee
// } from "../services/employeeService";

// function EmployeeDirectory(){
//     const [employees, setEmployees] = useState([]);
//     // const [search, setSearch] = useState("");
//     const [loading, setLoading] = useState(true);
//       const [error, setError] = useState("");
//   const [deleteLoading, setDeleteLoading] = useState(false);

//    // Fetch employees from API
//   const loadEmployees = async () => {
//     try {
//       setLoading(true);
//       setError("");
 
//       const data = await getEmployees();
//       setEmployees(data);
 
//     } catch (err) {
//       setError(err.message || "Failed to load employees.");
//     } finally {
//       setLoading(false);
//     }
//   };
  
//    useEffect(() => {
//     loadEmployees();
//   }, []);
 
//     // useEffect(() => {
//     //     let active = true;
 
//     //     getEmployees() .then((data) => {
//     //         if (active) {
//     //             setEmployees(data);
//     //         }
//     //     })
//     //     .catch((error) => {
//     //         console.error("Error loading employees:", error);
//     //     })
//     //     .finally(() => {
//     //         if (active) {
//     //            setLoading(false);
//     //         }
//     //     });
 
//     //     return () => {
//     //         active = false;
//     //     };
//         // const mockEmployees = [
//         //     {
//         //         id: 1,
//         //         name: "Rahul sharma",
//         //         email: "rahul@example.com",
//         //         department: "IT",
//         //         city: "Delhi"
//         //     },
//         //     {
//         //         id: 2,
//         //         name: "Priya verma",
//         //         email: "priya@example.com",
//         //         department: "HR",
//         //         city: "Mumbai"
//         //     },
//         //     {
//         //         id: 3,
//         //         name: "Amit kumar",
//         //         email: "amit@example.com",
//         //         department: "Finance",
//         //         city: "Jaipur"
//         //     },
//         //     {
//         //         id: 4,
//         //         name: "Sneha singh",
//         //         email: "sneha@example.com",
//         //         department: "IT",
//         //         city: "Bangalore"
//         //     },
//         //     {
//         //         id: 5,
//         //         name: "Rohan das",
//         //         email: "rohan@example.com",
//         //         department: "Marketing",
//         //         city: "Kolkata"
//         //     }
//         // ];

//         // const timer = setTimeout(() => {
//         //     setEmployees(mockEmployees);
//         //     setLoading(false);
//         // }, 1000);

//         // return() => clearTimeout(timer);
//     // }, []);

//     // const filteredEmployees = employees.filter((employee) => 
//     // employee.name.toLowerCase().includes(search.toLowerCase()) ||
//     // employee.email.toLowerCase().includes(search.toLowerCase()) ||
//     // employee.department.toLowerCase().includes(search.toLowerCase()) ||
//     // employee.city.toLowerCase().includes(search.toLowerCase())
//     // );
//     // Add employee
   
//       // Add employee through API
//   const handleAddEmployee = async (employee) => {
//     try {
//       const newEmployee = await createEmployee(employee);
 
//       setEmployees((prev) => [
//         newEmployee,
//         ...prev
//       ]);
 
//       setError("");
 
//     } catch (err) {
//       setError(err.message || "Unable to add employee.");
//       throw err;
//     }
//   };


//   // Update employee through API
//   const handleUpdateEmployee = async (id, updatedData) => {
//     try {
//       const updatedEmployee = await updateEmployee(
//         id,
//         updatedData
//       );
 
//       setEmployees((prev) =>
//         prev.map((employee) =>
//           employee.id === id
//             ? updatedEmployee
//             : employee
//         )
//       );
 
//       setError("");
 
//     } catch (err) {
//       setError(err.message || "Unable to update employee.");
//       throw err;
//     }
//   };
 

 
//     // // Delete employee
//     // const handleDeleteEmployee = (id) => {
//     //     setEmployees((prevEmployees) =>
//     //         prevEmployees.filter(
//     //          (employee) => employee.id !== id
//     //          )
//     //     );
//     // };

//       // Delete employee through API
//   const handleDeleteEmployee = async (id) => {
 
//     const confirmed = window.confirm(
//       "Are you sure you want to delete this employee?"
//     );
 
//     if (!confirmed) return;
 
//     try {
//       setDeleteLoading(true);
//       setError("");
 
//       await deleteEmployee(id);
 
//       setEmployees((prev) =>
//         prev.filter((employee) => employee.id !== id)
//       );
 
//     } catch (err) {
//       setError(err.message || "Unable to delete employee.");
//     } finally {
//       setDeleteLoading(false);
//     }
//   };
 
//     return(
//         <BrowserRouter>
 
//       <div className="min-h-screen bg-slate-50">
 
//         <NavBar />
 
//         <main className="max-w-7xl mx-auto px-5 py-10">
//            {/* Global Error Message */}
//           {error && (
//             <div className="bg-red-100 border border-red-300 text-red-700 p-4 rounded-xl mb-6 flex flex-wrap justify-between items-center gap-3">
 
//               <p>{error}</p>
 
//               <button
//                 onClick={loadEmployees}
//                 disabled={loading}
//                 className="bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg"
//               >
//                 {loading ? "Retrying..." : "Retry"}
//               </button>
 
//             </div>
//           )}
 
//           {deleteLoading && (
//             <p className="text-blue-600 mb-4">
//               Deleting employee...
//             </p>
//           )}


//           <Routes>
 
//             {/* Home Page */}
//             <Route
//               path="/"
//               element={
//                 <HomePage
//                   employees={employees}
//                   loading={loading}
//                 />
//               }
//             />
 
//             {/* Employee List */}
//             <Route
//               path="/employees"
//               element={
//                 <EmployeeListPage
//                   employees={employees}
//                   loading={loading}
//                   onDelete={handleDeleteEmployee}
//                 />
//               }
//             />
 
//             {/* Add Employee */}
//             <Route
//               path="/employees/new"
//               element={
//                 <AddEmployeePage
//                   onAdd={handleAddEmployee}
//                 />
//               }
//             />
 
//             {/* Employee Details */}
//             <Route
//               path="/employees/:id"
//               element={
//                 loading ? (
//                   <p className="text-center py-16 text-blue-600">
//                     Loading employee details...
//                   </p>
//                 ) : (
//                   <EmployeeDetailsPage
//                     employees={employees}
//                   />
//                 )
//               }
//             />

//             <Route
//               path="/employees/:id/edit"
//               element={
//                 loading ? (
//                   <p className="text-center py-16 text-blue-600">
//                     Loading employee...
//                   </p>
//                 ) : (
//                   <EditEmployeePage
//                     employees={employees}
//                     onUpdate={handleUpdateEmployee}
//                   />
//                 )
//               }
//             />
 
//             {/* Invalid URL */}
//             <Route
//               path="*"
//               element={<NotFoundPage />}
//             />
 
//           </Routes>
 
//         </main>
 
//       </div>
 
//     </BrowserRouter>
//         // <div className="min-h-screen bg-slate-50">
//         //     {/* Header */}
//         //     <nav className="bg-blue-700 text-white px-6 md:px-10 py-5 shadow-lg">
//         //         <h1 className="text-2xl font-bold">
//         //             Employee Directory
//         //         </h1>
//         //         <p className="text-blue-100 text-sm mt-1">
//         //             Employee Management System
//         //         </p>
//         //     </nav>

//         //     {/* Main content */}
//         //     <main className="max-w-6xl mx-auto px-5 py-10">
//         //         <div className="flex flex-col md:flex-row justify-between md:items-center gap-5 mb-8">
//         //             <div>
//         //                 <h2 className="text-3xl font-bold text-gray-800">
//         //                     Our Employees
//         //                 </h2>
//         //                 <p className="text-gray-500 mt-2">
//         //                     Browse and search employee information
//         //                 </p>
//         //             </div>

//         //             {/* Search Input */}
//         //             {/* <input
//         //             type="text"
//         //             placeholder="search by name,email,dept or city.."
//         //             value={search}
//         //             onChange={(e) =>
//         //                 setSearch(e.target.value)}
//         //             className="w-full md:w-96 px-4 py-3 bg-white border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"/> */}
//         //         </div>

//         //         {/* Employee Count */}
//         //         {!loading && (
//         //             <div className="mb-5 text-sm text-gray-600">
//         //                 Showing  <span className="font-bold text-blue-700">
//         //                     {filteredEmployees.length}
//         //                 </span>  employees
//         //             </div>
//         //         )}

//         //         {/* Conditional rendering */}
//         //         {loading ? (
//         //             <div className="flex flex-col items-center justify-center py-20">
//         //                 <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
//         //                 <p className="text-gray-500 mt-4">
//         //                     Loading employees...
//         //                 </p>
//         //             </div>
//         //             ): filteredEmployees.length === 0 ?
//         //         (
//         //             <div className="bg-white rounded-xl p-12 text-center border border-gray-200">
//         //                 <h3 className="text-xl font-semibold text-gray-700">
//         //                     No Employees Found
//         //                 </h3>
//         //                 <p className="text-gray-500 mt-2">
//         //                     Try searching with a different keyword.
//         //                 </p>
//         //             </div>
//         //             ) : (
//         //                 <EmployeeList employees={filteredEmployees} />
//         //             )}
//         //     </main>
//         // </div>
//     );
// }
// export default EmployeeDirectory;

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";
import Navbar from "./Navbar";
import ErrorBoundary from "./ErrorBoundary";
import { EmployeeProvider } from "../context/EmployeeContext";
import HomePage from "../pages/HomePage";
import EmployeeListPage from "../pages/EmployeeListPage";
import EmployeeDetailsPage from "../pages/EmployeeDetailsPage";
import AddEmployeePage from "../pages/AddEmployeePage";
import EditEmployeePage from "../pages/EditEmployeePage";
import NotFoundPage from "../pages/NotFoundPage";
 
function EmployeeDirectory() {
  return (
    <BrowserRouter>
      <EmployeeProvider>
        <ErrorBoundary>
          <div className="min-h-screen bg-slate-50">
            <Navbar />
            <main className="max-w-7xl mx-auto px-5 py-10">
              <Routes>
                <Route
                  path="/"
                  element={<HomePage />}
                />
 
                <Route
                  path="/employees"
                  element={<EmployeeListPage />}
                />
 
                <Route
                  path="/employees/new"
                  element={<AddEmployeePage />}
                />
 
                <Route
                  path="/employees/:id"
                  element={<EmployeeDetailsPage />}
                />
 
                <Route
                  path="/employees/:id/edit"
                  element={<EditEmployeePage />}
                />
 
                <Route
                  path="*"
                  element={<NotFoundPage />}
                />
 
              </Routes>
            </main>
          </div>
        </ErrorBoundary>
      </EmployeeProvider>
    </BrowserRouter>
  );
} 
export default EmployeeDirectory;