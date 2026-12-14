import Table from "./common/Table";
function EmployeeTable({ employees }) {
  const columns = [
    {
      key: "id",
      label: "ID",
    },
    {
      key: "name",
      label: "Name",
    },
    {
      key: "email",
      label: "Email", 
    },
    {
      key: "department",
      label: "Department",
      render: (employee) => (
        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
          {employee.department}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Employee Details
        </h2>

        <p className="text-gray-500 mt-1">
          View employee information in tabular format
        </p>
      </div>

      <Table
        columns={columns}
        data={employees}
      />
    </div>
  );
}
export default EmployeeTable;