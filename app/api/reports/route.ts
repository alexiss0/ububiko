import { NextRequest, NextResponse } from 'next/server'
import { dbConnect } from '@/lib/db'
import Sale from '@/models/Sale'

export async function GET(req: NextRequest) {
  await dbConnect()
  const { searchParams } = new URL(req.url)
  const from = searchParams.get('from')
  const to = searchParams.get('to')
  const employee = searchParams.get('employee')

  const match: any = {}
  if (from || to) {
    match.date = {}
    if (from) match.date.$gte = new Date(from)
    if (to) match.date.$lte = new Date(to)
  }
  if (employee) match.employeeName = employee

  const pipeline: any[] = [ { $match: match } ]

  const perDay = await Sale.aggregate([
    ...pipeline,
    { $group: { _id: { $dateToString: { date: '$date', format: '%Y-%m-%d' } }, total: { $sum: '$total' }, count: { $sum: 1 } } },
    { $sort: { _id: 1 } }
  ])

  const perEmployeePerDay = await Sale.aggregate([
    ...pipeline,
    { $group: { _id: { day: { $dateToString: { date: '$date', format: '%Y-%m-%d' } }, employee: '$employeeName' }, total: { $sum: '$total' }, count: { $sum: 1 } } },
    { $sort: { '_id.day': 1, total: -1 } }
  ])

  const totals = await Sale.aggregate([
    ...pipeline,
    { $group: { _id: null, total: { $sum: '$total' }, count: { $sum: 1 } } }
  ])

  return NextResponse.json({ perDay, perEmployeePerDay, totals: totals[0] || { total: 0, count: 0 } })
}
