import { BrowserRouter, Routes, Route } from "react-router-dom";
import { EmployeeProvider } from "../context/EmployeeContext";
import ErrorBoundary from "./ErrorBoundary";
import HomePage from "../pages/HomePage";
import EmployeeListPage from "../pages/EmployeeListPage";
import EmployeeDetailsPage from "../pages/EmployeeDetailsPage";
import AddEmployeePage from "../pages/AddEmployeePage";
import EditEmployeePage from "../pages/EditEmployeePage";
import NotFoundPage from "../pages/NotFoundPage";
import Navbar from "./Navbar";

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