"use client"
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function EmployeeForm({ onCreated }: { onCreated?: ()=>void }){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent){
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      })
      if (!res.ok) {
        const j = await res.json().catch(()=>({}))
        throw new Error(j.error || 'Byanze kurema umukozi')
      }
      toast.success('Umukozi yashyizweho')
      setName(''); setEmail(''); setPassword('')
      onCreated?.()
    } catch (err:any) {
      toast.error(err.message || 'Byanze')
    } finally { setLoading(false) }
  }

  return (
    <form onSubmit={submit} className="flex flex-wrap gap-2">
      <input value={name} onChange={e=> setName(e.target.value)} name="name" placeholder="Izina" className="border rounded px-2 py-1" required/>
      <input value={email} onChange={e=> setEmail(e.target.value)} name="email" type="email" placeholder="Imeli" className="border rounded px-2 py-1" required/>
      <input value={password} onChange={e=> setPassword(e.target.value)} name="password" type="password" placeholder="Ijambobanga" className="border rounded px-2 py-1" required/>
      <button disabled={loading} className="px-3 rounded bg-brand text-white disabled:opacity-60">{loading ? 'Kongera...' : 'Ongeraho'}</button>
    </form>
  )
}
