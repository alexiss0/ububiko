"use client"
import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'

export default function LoginPage(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(()=>{ (async()=>{
    const res = await fetch('/api/auth/me')
    if (res.ok) window.location.href = '/dashboard'
  })() },[])

  async function onSubmit(e: React.FormEvent){
    e.preventDefault()
    const res = await fetch('/api/auth/login', { method:'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
    if (res.ok) {
      toast.success('Welcome')
      window.location.href = '/dashboard'
    }
    else { const j = await res.json(); toast.error(j.error || 'Login failed') }
  }

  return (
    <div className="min-h-screen grid place-items-center p-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm border rounded-xl p-6 bg-white space-y-4">
        <div className="text-xl font-semibold">Injira muri Ububiko</div>
        <div>
          <label className="text-sm">Imeli</label>
          <input value={email} onChange={e=> setEmail(e.target.value)} className="w-full mt-1 border rounded px-3 py-2 bg-transparent"/>
        </div>
        <div>
          <label className="text-sm">Ijambobanga</label>
          <input type="password" value={password} onChange={e=> setPassword(e.target.value)} className="w-full mt-1 border rounded px-3 py-2 bg-transparent"/>
        </div>
        <button className="w-full py-2 rounded bg-brand text-white">Injira</button>
      </form>
    </div>
  )
}
