import { Link, NavLink } from "react-router-dom";
 
function NavBar() {
  const appTitle =
    import.meta.env.VITE_APP_TITLE || "Employee Management System";
 
  const navClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg transition ${
      isActive
        ? "bg-blue-800 text-white"
        : "text-blue-100 hover:bg-blue-600"
    }`;
 
  return (
    <nav className="bg-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-5 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
 
        <Link to="/" className="text-xl font-bold">
          {appTitle}
        </Link>
 
        <div className="flex gap-2 text-sm font-medium">
 
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
 
          <NavLink to="/employees" className={navClass}>
            Employees
          </NavLink>
 
          <NavLink to="/employees/new" className={navClass}>
            Add Employee
          </NavLink>
 
        </div>
      </div>
    </nav>
  );
}
export default NavBar;