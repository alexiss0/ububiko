"use client"
import { useEffect, useMemo, useState } from 'react'
import { formatCurrency } from '@/lib/utils'

export default function ReportsPage(){
  const [from, setFrom] = useState<string>('')
  const [to, setTo] = useState<string>('')
  const [employee, setEmployee] = useState<string>('')
  const [data, setData] = useState<any>({ perDay: [], perEmployeePerDay: [], totals: { total: 0, count: 0 } })
  const [employees, setEmployees] = useState<any[]>([])

  useEffect(()=>{ (async()=>{
    const es = await fetch('/api/employees').then(r=> r.json())
    setEmployees(es)
  })() },[])

  async function load(){
    const params = new URLSearchParams()
    if (from) params.set('from', from)
    if (to) params.set('to', to)
    if (employee) params.set('employee', employee)
    const res = await fetch(`/api/reports?${params.toString()}`)
    const json = await res.json()
    setData(json)
  }

  useEffect(()=>{ load() },[])

  const csv = useMemo(()=>{
    const rows = [['Date','Employee','Sales Count','Total']]
    for (const r of data.perEmployeePerDay){
      rows.push([r._id.day, r._id.employee||'', String(r.count), String(r.total)])
    }
    return rows.map(r=> r.map(x=> `"${String(x).replaceAll('"','""')}"`).join(',')).join('\n')
  },[data])

  function downloadCSV(){
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'ububiko_report.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <div className="text-xl font-semibold mb-4">Raporo</div>
      <div className="flex flex-wrap gap-3 items-end mb-4">
        <div>
          <label className="text-sm">Itangiriro</label>
          <input type="date" value={from} onChange={e=> setFrom(e.target.value)} className="block border rounded px-2 py-1"/>
        </div>
        <div>
          <label className="text-sm">Iherezo</label>
          <input type="date" value={to} onChange={e=> setTo(e.target.value)} className="block border rounded px-2 py-1"/>
        </div>
        <div>
          <label className="text-sm">Umukozi</label>
          <select value={employee} onChange={e=> setEmployee(e.target.value)} className="block border rounded px-2 py-1 min-w-[200px]">
            <option value="">Byose</option>
            {employees.map(e=> <option key={e._id} value={e.name}>{e.name}</option>)}
          </select>
        </div>
        <button onClick={load} className="px-3 py-2 rounded bg-brand text-white">Shungura</button>
        <button onClick={downloadCSV} className="px-3 py-2 rounded border">Ohereza CSV</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <SummaryCard title="Ibigurishwa byose" value={data.totals.count} />
        <SummaryCard title="Amafaranga yose yinjijwe" value={formatCurrency(data.totals.total||0)} />
        <SummaryCard title="Iminsi irimo" value={data.perDay.length} />
      </div>

      <div className="border rounded overflow-hidden mb-6 bg-white">
        <div className="px-3 py-2 font-medium border-b">Ku munsi</div>
        <table className="w-full text-sm">
          <thead className="bg-neutral-50">
            <tr><th className="text-left p-2">Umunsi</th><th className="text-left p-2">Ibigurishwa</th><th className="text-left p-2">Amafaranga</th></tr>
          </thead>
          <tbody>
            {data.perDay.map((r:any, i:number)=> (
              <tr key={i} className="border-t"><td className="p-2">{r._id}</td><td className="p-2">{r.count}</td><td className="p-2">{formatCurrency(r.total)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border rounded overflow-hidden bg-white">
        <div className="px-3 py-2 font-medium border-b">Ku mukozi ku munsi</div>
        <table className="w-full text-sm">
          <thead className="bg-neutral-50">
            <tr><th className="text-left p-2">Umunsi</th><th className="text-left p-2">Umukozi</th><th className="text-left p-2">Ibigurishwa</th><th className="text-left p-2">Amafaranga</th></tr>
          </thead>
          <tbody>
            {data.perEmployeePerDay.map((r:any, i:number)=> (
              <tr key={i} className="border-t"><td className="p-2">{r._id.day}</td><td className="p-2">{r._id.employee||''}</td><td className="p-2">{r.count}</td><td className="p-2">{formatCurrency(r.total)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function SummaryCard({ title, value }: { title: string; value: any }){
  return (
    <div className="border rounded p-4 bg-white">
      <div className="text-sm text-neutral-500">{title}</div>
      <div className="text-xl font-semibold mt-1">{value}</div>
    </div>
  )
}
