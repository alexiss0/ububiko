import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import { dbConnect } from '@/lib/db'
import Product from '@/models/Product'
import Sale from '@/models/Sale'
import Employee from '@/models/Employee'
import { LOW_STOCK_THRESHOLD } from '@/lib/utils'
import { getSession, requireRole } from '@/lib/auth'
import mongoose from 'mongoose'
import { formatCurrency } from '@/lib/utils'
import AdminSummaryClient from '@/components/AdminSummaryClient'
export const metadata = {
  title: 'Urubuga',
  description: 'Urupapuro nyamukuru: inshamake y’iby’ingenzi, ibicuruzwa, abakozi, ibigirijwe uyu munsi n’ubutumwa bw’ibikiri bike.'
} as const

export default async function Dashboard(){
  const session = await getSession()
  if (!session) return <div className="p-4">Unauthorized</div>

  await dbConnect()
  if (requireRole(session, 'admin')) {
    const [products, todaySales, employees] = await Promise.all([
      Product.countDocuments(),
      Sale.aggregate([
        { $match: { date: { $gte: new Date(new Date().setHours(0,0,0,0)) } } },
        { $group: { _id: null, total: { $sum: '$total' }, count: { $sum: 1 } } }
      ]),
      Employee.countDocuments()
    ])
    const salesSummary = todaySales[0] || { total: 0, count: 0 }
    const lowStock = await Product.find({ quantity: { $lt: LOW_STOCK_THRESHOLD } }).lean()
    const hardworking = await Sale.aggregate([
      { $match: { date: { $gte: new Date(new Date().setHours(0,0,0,0)) } } },
      { $group: { _id: '$employeeName', count: { $sum: 1 } } },
      { $sort: { count: -1 } }, { $limit: 1 }
    ])
    const initial = {
      products,
      employees,
      salesTodayCount: salesSummary.count || 0,
      salesTodayTotal: salesSummary.total || 0,
      lowStock: lowStock.map((p:any)=> ({ _id: String(p._id), name: p.name, quantity: Number(p.quantity||0) })),
      hardworking: hardworking[0] ? { name: hardworking[0]._id, count: hardworking[0].count } : null
    }
    return (
      <div>
        <Navbar />
        <div className="max-w-6xl mx-auto flex gap-6 px-4">
          <Sidebar />
          <main className="flex-1 py-6 space-y-6">
            <AdminSummaryClient initial={initial} />
          </main>
        </div>
      </div>
    )
  }

  // Employee dashboard
  const startOfToday = new Date(new Date().setHours(0,0,0,0))
  const empId = mongoose.Types.ObjectId.isValid(session._id) ? new mongoose.Types.ObjectId(session._id) : undefined
  const [mineTodayAgg, recent] = await Promise.all([
    Sale.aggregate([
      { $match: { ...(empId ? { employeeId: empId } : {}), date: { $gte: startOfToday } } },
      { $group: { _id: null, total: { $sum: '$total' }, count: { $sum: 1 } } }
    ]),
    Sale.find(empId ? { employeeId: empId } : {}).sort({ createdAt: -1 }).limit(10).lean()
  ])
  const mineToday = mineTodayAgg[0] || { total: 0, count: 0 }

  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto flex gap-6 px-4">
        <Sidebar />
        <main className="flex-1 py-6 space-y-6">
          <div className="text-xl font-semibold">Murakaza neza, {session.name}</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card title="Ibigurishwa byawe uyu munsi" value={mineToday.count} />
            <Card title="Amafaranga winjije uyu munsi" value={formatCurrency(mineToday.total||0)} />
            <Card title="Gikorwa vuba" value={<a className="text-brand underline" href="/sales">Andika igurishwa →</a>} />
          </div>
          <div className="border rounded-lg p-4 bg-white">
            <div className="font-semibold mb-2">Ibigurishwa biheruka</div>
            <ul className="text-sm space-y-1">
              {recent.map((s:any)=> (
                <li key={s._id} className="flex justify-between">
                  <span>{s.productName} × {s.qty}</span>
                  <span>{formatCurrency(s.total)}</span>
                </li>
              ))}
              {recent.length === 0 && <li>Nta bigurishwa birabaho.</li>}
            </ul>
          </div>
        </main>
      </div>
    </div>
  )
}

function Card({ title, value }: { title: string; value: any }){
  return (
    <div className="border rounded-lg p-4 bg-white">
      <div className="text-sm text-neutral-500">{title}</div>
      <div className="text-2xl font-semibold mt-1">{value}</div>
    </div>
  )
}
