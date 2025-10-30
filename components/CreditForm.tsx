"use client"
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

export default function CreditForm({ onCreated }: { onCreated?: ()=> void }){
  const [products, setProducts] = useState<any[]>([])
  const [productId, setProductId] = useState('')
  const [qty, setQty] = useState(1)
  const [debtorName, setDebtorName] = useState('')
  const [debtorPhone, setDebtorPhone] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(()=>{ (async()=>{
    const res = await fetch('/api/products')
    const data = await res.json()
    setProducts(data)
  })() },[])

  async function submit(e: React.FormEvent){
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/credits', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ productId, qty, debtorName, debtorPhone, dueDate }) })
      if (!res.ok) {
        const j = await res.json().catch(()=>({}))
        throw new Error(j.error || 'Byanze kwandika inguzanyo')
      }
      toast.success('Inguzanyo yashyizweho')
      setProductId(''); setQty(1); setDebtorName(''); setDebtorPhone(''); setDueDate('')
      onCreated?.()
    } catch(err: any){ toast.error(err.message || 'Byanze') }
    finally { setLoading(false) }
  }

  return (
    <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-6 gap-2">
      <div className="md:col-span-2">
        <label className="text-sm">Igicuruzwa</label>
        <select value={productId} onChange={e=> setProductId(e.target.value)} className="w-full mt-1 border rounded px-3 py-2 bg-transparent" required>
          <option value="">- Hitamo -</option>
          {products.map((p:any)=> <option key={p._id} value={p._id}>{p.name} (ingano {p.quantity})</option>)}
        </select>
      </div>
      <div>
        <label className="text-sm">Ingano</label>
        <input type="number" min={1} value={qty} onChange={e=> setQty(Number(e.target.value))} className="w-full mt-1 border rounded px-3 py-2 bg-transparent" required />
      </div>
      <div>
        <label className="text-sm">Uwagiye kwishyura (Izina)</label>
        <input value={debtorName} onChange={e=> setDebtorName(e.target.value)} className="w-full mt-1 border rounded px-3 py-2 bg-transparent" required />
      </div>
      <div>
        <label className="text-sm">Telefoni</label>
        <input value={debtorPhone} onChange={e=> setDebtorPhone(e.target.value)} className="w-full mt-1 border rounded px-3 py-2 bg-transparent" />
      </div>
      <div>
        <label className="text-sm">Itariki yo kwishyura</label>
        <input type="date" value={dueDate} onChange={e=> setDueDate(e.target.value)} className="w-full mt-1 border rounded px-3 py-2 bg-transparent" required />
      </div>
      <div className="flex items-end">
        <button disabled={loading} className="w-full px-4 py-2 rounded bg-brand text-white disabled:opacity-60">{loading ? 'Birakorwa...' : 'Andika inguzanyo'}</button>
      </div>
    </form>
  )
}
