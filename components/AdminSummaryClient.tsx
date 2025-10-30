"use client"
import { useEffect, useState } from 'react'
import { formatCurrency } from '@/lib/utils'

type Summary = {
  products: number
  employees: number
  salesTodayCount: number
  salesTodayTotal: number
  lowStock: { _id: string; name: string; quantity: number }[]
  hardworking: { name: string; count: number } | null
}

export default function AdminSummaryClient({ initial }: { initial?: Summary }){
  const [data, setData] = useState<Summary | null>(initial || null)

  async function load(){
    const res = await fetch('/api/dashboard/summary', { cache: 'no-store' })
    if (res.ok) setData(await res.json())
  }

  useEffect(()=>{
    load()
    const id = setInterval(load, 1000)
    const onVis = () => { if (document.visibilityState === 'visible') load() }
    document.addEventListener('visibilitychange', onVis)
    return ()=> { clearInterval(id); document.removeEventListener('visibilitychange', onVis) }
  },[])

  if (!data) return <div className="text-sm text-neutral-500">Loading...</div>

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card title="Ibicuruzwa" value={data.products} />
        <Card title="Abakozi" value={data.employees} />
        <Card title="Ibigurishwa uyu munsi" value={data.salesTodayCount} />
        <Card title="Amafaranga uyu munsi" value={formatCurrency(data.salesTodayTotal||0)} />
      </div>
      <div className="border rounded-lg p-4 bg-white">
        <div className="font-semibold mb-2">Umukozi wakoze cyane uyu munsi</div>
        <div>{data.hardworking?.name || '—'} ({data.hardworking?.count || 0} bigurishwa)</div>
      </div>
      <div className="border rounded-lg p-4 bg-white">
        <div className="font-semibold mb-2">Ubutumwa: Ibikiri bike</div>
        <ul className="text-sm list-disc pl-5">
          {data.lowStock.map((p)=> <li key={p._id}>{p.name} — ingano {p.quantity}</li>)}
          {data.lowStock.length === 0 && <li>Byose bimeze neza</li>}
        </ul>
      </div>
    </div>
  )
}

function Card({ title, value }: { title: string; value: any }){
  return (
    <div className="border rounded-lg p-4 bg-white">
      <div className="text-sm text-neutral-500">{title}</div>
      <div className="text-2xl font-semibold mt-1">{value}</div>
    </div>
  )
}
