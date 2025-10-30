import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import SalesForm from '@/components/SalesForm'
import { getSession } from '@/lib/auth'

export default async function SalesPage(){
  const session = await getSession()
  if (!session) return <div className="p-4">Unauthorized</div>
  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto flex gap-6 px-4">
        <Sidebar />
        <main className="flex-1 py-6 space-y-6">
          <div className="text-xl font-semibold">Record Sale</div>
          <SalesForm />
        </main>
      </div>
    </div>
  )
}
