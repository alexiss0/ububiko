export default function ReportTable({ rows }: { rows: any[] }){
  return (
    <div className="overflow-x-auto border rounded-lg bg-white dark:bg-neutral-900">
      <table className="w-full text-sm">
        <thead className="bg-neutral-50 dark:bg-neutral-800">
          <tr>
            <th className="text-left p-2">Date</th>
            <th className="text-left p-2">Employee</th>
            <th className="text-left p-2">Sales Count</th>
            <th className="text-left p-2">Total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i)=> (
            <tr key={i} className="border-t">
              <td className="p-2">{new Date(r.date).toLocaleDateString()}</td>
              <td className="p-2">{r.employeeName}</td>
              <td className="p-2">{r.count}</td>
              <td className="p-2">${r.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
