"use client"
import Link from 'next/link'
import { LogOut } from 'lucide-react'

export default function Navbar(){
  async function logout(){
    await fetch('/api/auth/login', { method: 'DELETE' })
    window.location.href = '/login'
  }
  return (
    <div className="w-full border-b bg-white backdrop-blur sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/dashboard" className="font-semibold">Ububiko</Link>
        <div className="flex items-center gap-3">
          <button onClick={logout} className="p-2 rounded hover:bg-neutral-100" title="Sohoka"><LogOut size={18}/></button>
        </div>
      </div>
    </div>
  )
}
