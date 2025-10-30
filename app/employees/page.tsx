import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import { getSession, requireRole } from '@/lib/auth'
import EmployeesClient from '@/components/EmployeesClient'
export const metadata = {
  title: 'Abakozi',
  description: 'Cunga abakozi: ongeraho, usibe, urebe urutonde rw’abakozi mu sisiteme ya Ububiko.'
} as const

export default async function EmployeesPage(){
  const session = await getSession()
  if (!session || !requireRole(session, 'admin')) return <div className="p-4">Unauthorized</div>
  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto flex gap-6 px-4">
        <Sidebar />
        <main className="flex-1 py-6 space-y-6">
          <div className="text-xl font-semibold">Abakozi</div>
          <EmployeesClient />
        </main>
      </div>
    </div>
  )
}
