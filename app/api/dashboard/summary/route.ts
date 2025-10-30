import { NextResponse } from 'next/server'
import { dbConnect } from '@/lib/db'
import Product from '@/models/Product'
import Sale from '@/models/Sale'
import Employee from '@/models/Employee'
import { LOW_STOCK_THRESHOLD } from '@/lib/utils'

export async function GET(){
  await dbConnect()
  const startOfToday = new Date(new Date().setHours(0,0,0,0))
  const [products, employees, todayAgg, lowStock] = await Promise.all([
    Product.countDocuments(),
    Employee.countDocuments(),
    Sale.aggregate([
      { $match: { date: { $gte: startOfToday } } },
      { $group: { _id: null, total: { $sum: '$total' }, count: { $sum: 1 } } }
    ]),
    Product.find({ quantity: { $lt: LOW_STOCK_THRESHOLD } }).select('name quantity').lean(),
  ])
  const hardworking = await Sale.aggregate([
    { $match: { date: { $gte: startOfToday } } },
    { $group: { _id: '$employeeName', count: { $sum: 1 } } },
    { $sort: { count: -1 } }, { $limit: 1 }
  ])
  const salesToday = todayAgg[0] || { total: 0, count: 0 }
  return NextResponse.json({
    products,
    employees,
    salesTodayCount: salesToday.count || 0,
    salesTodayTotal: salesToday.total || 0,
    lowStock: lowStock.map((p:any)=> ({ _id: String(p._id), name: p.name, quantity: Number(p.quantity||0) })),
    hardworking: hardworking[0] ? { name: hardworking[0]._id, count: hardworking[0].count } : null
  })
}
