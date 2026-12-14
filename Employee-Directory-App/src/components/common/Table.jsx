function Table({ columns, data, rowKey = "id" }) {
  return (
    <div className="bg-white rounded-xl border border-[#DCC6A1] overflow-hidden">
      {/* Table Header */}
      <div className="px-6 py-4 bg-[#142B4A] text-white flex justify-between items-center">
        <h2 className="text-lg font-semibold">
          Employee Records
        </h2>

        <span className="bg-[#DCC6A1] text-[#142B4A] px-3 py-1 rounded-full text-sm font-semibold">
          {data.length} Employees
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#F7F4ED">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-6 py-4 text-left text-sm font-semibold text-[#142B4A] uppercase tracking-wide"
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
                className={`border-t border-[#E8DFD0] transition-colors hover:bg-[#F7F4ED] ${
                  index % 2 === 0
                    ? "bg-white"
                    : "bg-[#FAF8F3]"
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