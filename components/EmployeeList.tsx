"use client"
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

export default function EmployeeList(){
  const [employees, setEmployees] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  async function load(){
    setLoading(true)
    try {
      const res = await fetch('/api/employees')
      const data = await res.json()
      setEmployees(data)
    } finally { setLoading(false) }
  }

  useEffect(()=>{ load() },[])

  async function remove(id: string){
    if (!confirm('Uremeza gusiba uyu mukozi?')) return
    const res = await fetch(`/api/employees?id=${id}`, { method: 'DELETE' })
    if (!res.ok) {
      const j = await res.json().catch(()=>({}))
      toast.error(j.error || 'Byanze gusiba')
      return
    }
    toast.success('Byasibwe')
    setEmployees((prev)=> prev.filter(e=> e._id !== id))
  }

  if (loading) return <div className="text-sm text-neutral-500">Birimo kubikwa...</div>

  return (
    <div className="grid gap-2">
      {employees.map(e=> (
        <div key={e._id} className="flex items-center justify-between border rounded px-3 py-2 bg-white dark:bg-neutral-900">
          <div>
            <div className="font-medium">{e.name}</div>
            <div className="text-sm text-neutral-500">{e.email}</div>
          </div>
          <button onClick={()=> remove(e._id)} className="px-3 py-1 rounded bg-red-500 text-white">Siba</button>
        </div>
      ))}
      {employees.length === 0 && <div className="text-sm text-neutral-500">Nta mukozi urimo.</div>}
    </div>
  )
}
