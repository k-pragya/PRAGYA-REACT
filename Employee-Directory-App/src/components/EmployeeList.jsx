// import EmployeeCard from "./EmployeeCard";
// function EmployeeList({ employees , onDelete}){
//     return(
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
//             {employees.map((employee) => (
//                 <EmployeeCard
//                 key={employee.id}
//                 employee={employee}
//                 onDelete={onDelete}
//                />
//             ))}
//         </div>
//     );
// }
// export default EmployeeList;

import EmployeeCard from "./EmployeeCard";
function EmployeeList({ employees }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          employee={employee}
        />
      ))}
    </div>
  );
} 
export default EmployeeList;