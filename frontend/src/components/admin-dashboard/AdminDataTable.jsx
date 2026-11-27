function AdminDataTable({ columns, rows, label }) {
  return (
    <div className="overflow-x-auto rounded-card border border-border bg-white">
      <table className="w-full min-w-[760px] border-collapse text-left text-sm">
        <caption className="sr-only">{label}</caption>
        <thead className="bg-background text-xs uppercase tracking-wide text-secondary-text">
          <tr>
            {columns.map((column) => (
              <th
                className={`px-4 py-3 font-medium ${column.className ?? ''}`}
                key={column.key}
                scope="col"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => (
            <tr className="align-middle" key={row.id}>
              {columns.map((column) => (
                <td
                  className={`px-4 py-3.5 text-main-text ${column.className ?? ''}`}
                  key={column.key}
                >
                  {column.render ? column.render(row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AdminDataTable
