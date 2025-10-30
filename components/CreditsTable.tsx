"use client"
import { useEffect, useState } from 'react'
import { formatCurrency } from '@/lib/utils'
import toast from 'react-hot-toast'

export default function CreditsTable({ role }: { role: 'admin'|'employee' }){
  const [rows, setRows] = useState<any[]>([])
  const [status, setStatus] = useState<string>('')
  const [loading, setLoading] = useState(true)

  async function load(){
    setLoading(true)
    const qs = new URLSearchParams()
    if (status) qs.set('status', status)
    const res = await fetch(`/api/credits?${qs.toString()}`)
    const data = await res.json()
    setRows(data)
    setLoading(false)
  }

  useEffect(()=>{ load() },[status])

  async function markPaid(id: string){
    const res = await fetch('/api/credits', { method:'PATCH', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ id, status: 'yishyuwe' }) })
    if (!res.ok) {
      const j = await res.json().catch(()=>({}))
      toast.error(j.error || 'Byanze guhindura')
      return
    }
    toast.success('Byemejwe ko byishyuwe')
    load()
  }

  return (
    <div className="space-y-3">
      <div className="flex items-end gap-2">
        <div>
          <label className="text-sm">Imiterere</label>
          <select value={status} onChange={e=> setStatus(e.target.value)} className="block border rounded px-2 py-1">
            <option value="">Zose</option>
            <option value="idakishyuwe">Zidakishyuwe</option>
            <option value="yishyuwe">Zishyuwe</option>
          </select>
        </div>
        <button onClick={load} className="px-3 py-2 rounded border">Shungura</button>
      </div>

      {loading ? (
        <div className="text-sm text-neutral-500">Birimo kubikwa...</div>
      ) : (
        <div className="overflow-x-auto border rounded bg-white">
          <table className="w-full text-sm">
            <thead className="bg-neutral-50">
              <tr>
                <th className="text-left p-2">Itariki</th>
                <th className="text-left p-2">Uwagiye kwishyura</th>
                <th className="text-left p-2">Igicuruzwa</th>
                <th className="text-left p-2">Ingano</th>
                <th className="text-left p-2">Igiciro</th>
                <th className="text-left p-2">Uzasubiza</th>
                <th className="text-left p-2">Uwayitanze</th>
                <th className="text-left p-2">Imiterere</th>
                {role === 'admin' && <th className="text-left p-2">Igikorwa</th>}
              </tr>
            </thead>
            <tbody>
              {rows.map((r)=> (
                <tr key={r._id} className="border-t">
                  <td className="p-2">{new Date(r.createdAt).toLocaleDateString()}</td>
                  <td className="p-2">{r.debtorName} {r.debtorPhone ? `(${r.debtorPhone})` : ''}</td>
                  <td className="p-2">{r.productName}</td>
                  <td className="p-2">{r.qty}</td>
                  <td className="p-2">{formatCurrency(r.total)} ({formatCurrency(r.unitPrice)}/kintu)</td>
                  <td className="p-2">{new Date(r.dueDate).toLocaleDateString()}</td>
                  <td className="p-2">{r.employeeName || '-'}</td>
                  <td className="p-2">{r.status === 'idakishyuwe' ? 'Idakishyuwe' : 'Yishyuwe'}</td>
                  {role === 'admin' && (
                    <td className="p-2">
                      {r.status === 'idakishyuwe' ? (
                        <button onClick={()=> markPaid(r._id)} className="px-2 py-1 rounded bg-brand text-white">Yishyuwe</button>
                      ) : (
                        <span className="text-neutral-400">—</span>
                      )}
                    </td>
                  )}
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td className="p-2 text-neutral-500" colSpan={role==='admin'?9:8}>Nta nguzanyo irimo.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
