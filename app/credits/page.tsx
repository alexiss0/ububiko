import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import CreditForm from '@/components/CreditForm'
import CreditsTable from '@/components/CreditsTable'
import { getSession } from '@/lib/auth'

export default async function CreditsPage(){
  const session = await getSession()
  if (!session) return <div className="p-4">Unauthorized</div>
  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto flex gap-6 px-4">
        <Sidebar />
        <main className="flex-1 py-6 space-y-6">
          <div className="text-xl font-semibold">Inguzanyo</div>
          <div className="border rounded-lg p-4 bg-white">
            <div className="font-medium mb-3">Andika inguzanyo nshya</div>
            <CreditForm />
          </div>
          <div className="border rounded-lg p-4 bg-white">
            <div className="font-medium mb-3">Urutonde rw’inguzanyo</div>
            <CreditsTable role={session.role} />
          </div>
        </main>
      </div>
    </div>
  )
}
