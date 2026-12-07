function Table({ columns, data, rowKey = "id" }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      {/* Table Header */}
      <div className="px-6 py-4 border-b bg-blue-600 text-white flex justify-between items-center">
        <h2 className="text-lg font-semibold">
          Employee Records
        </h2>

        <span className="bg-white text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
          {data.length} Employees
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-6 py-4 text-left text-sm font-bold text-gray-700 uppercase tracking-wide"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map((item, index) => (
              <tr
                key={item[rowKey]}
                className={`border-t transition duration-200 hover:bg-blue-50 ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-gray-50"
                }`}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="px-6 py-4 text-sm text-gray-700"
                  >
                    {column.render
                      ? column.render(item)
                      : item[column.key]}
                  </td>
                ))}
              </tr>
            ))}

            {data.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="py-10 text-center text-gray-500"
                >
                  No employees found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default Table;