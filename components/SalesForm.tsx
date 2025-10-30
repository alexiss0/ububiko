"use client"
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

export default function SalesForm(){
  const [products, setProducts] = useState<any[]>([])
  const [productId, setProductId] = useState('')
  const [qty, setQty] = useState(1)

  useEffect(()=>{ (async()=>{
    const res = await fetch('/api/products')
    const data = await res.json()
    setProducts(data)
  })() },[])

  async function recordSale(e: React.FormEvent){
    e.preventDefault()
    const res = await fetch('/api/sales', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ productId, qty }) })
    if (res.ok) { toast.success('Sale recorded'); setProductId(''); setQty(1) }
    else { const j = await res.json(); toast.error(j.error || 'Failed') }
  }

  return (
    <form onSubmit={recordSale} className="border rounded-lg p-4 bg-white dark:bg-neutral-900 space-y-3">
      <div>
        <label className="text-sm">Product</label>
        <select value={productId} onChange={e=> setProductId(e.target.value)} className="w-full mt-1 border rounded px-3 py-2 bg-transparent">
          <option value="">Select product</option>
          {products.map(p=> <option key={p._id} value={p._id}>{p.name} (qty {p.quantity})</option>)}
        </select>
      </div>
      <div>
        <label className="text-sm">Quantity</label>
        <input type="number" min={1} value={qty} onChange={e=> setQty(Number(e.target.value))} className="w-full mt-1 border rounded px-3 py-2 bg-transparent"/>
      </div>
      <button className="px-4 py-2 rounded bg-brand text-white">Record Sale</button>
    </form>
  )
}
