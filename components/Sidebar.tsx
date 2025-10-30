"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Boxes, Receipt, Users2, BarChart3 } from 'lucide-react'
import clsx from 'clsx'
import { useEffect, useState } from 'react'

const links = [
  { href: '/dashboard', label: 'Urubuga', icon: LayoutDashboard },
  { href: '/products', label: 'Ibicuruzwa', icon: Boxes },
  { href: '/sales', label: 'Ibigurishwa', icon: Receipt },
  { href: '/credits', label: 'Inguzanyo', icon: Receipt },
  { href: '/employees', label: 'Abakozi', icon: Users2 },
  { href: '/reports', label: 'Raporo', icon: BarChart3 },
]

export default function Sidebar(){
  const pathname = usePathname()
  const [role, setRole] = useState<'admin'|'employee'|'unknown'>('unknown')
  useEffect(()=>{ (async()=>{
    try {
      const res = await fetch('/api/auth/me')
      if (res.ok) {
        const { user } = await res.json()
        setRole(user?.role || 'unknown')
      }
    } catch {}
  })() },[])

  const visibleLinks = links.filter(l => {
    if (role === 'employee' && (l.href === '/employees' || l.href === '/reports')) return false
    return true
  })
  return (
    <aside className="w-56 border-r h-[calc(100vh-56px)] sticky top-14 hidden md:block">
      <nav className="p-3 space-y-1">
        {visibleLinks.map(l => {
          const Icon = l.icon
          const active = pathname.startsWith(l.href)
          return (
            <Link key={l.href} href={l.href} className={clsx('flex items-center gap-2 px-3 py-2 rounded hover:bg-neutral-100', active && 'bg-neutral-100 font-medium')}>
              <Icon size={18}/> {l.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
