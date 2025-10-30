import { NextRequest, NextResponse } from 'next/server'
import { dbConnect } from '@/lib/db'
import Product from '@/models/Product'
import Credit from '@/models/Credit'
import { getSession } from '@/lib/auth'
import mongoose from 'mongoose'

export async function GET(req: NextRequest){
  await dbConnect()
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status') // 'idakishyuwe' | 'yishyuwe' | null
  const match: any = {}
  if (status) match.status = status
  if (session.role === 'employee' && mongoose.Types.ObjectId.isValid(session._id)) {
    match.employeeId = new mongoose.Types.ObjectId(session._id)
  }
  const list = await Credit.find(match).sort({ createdAt: -1 }).lean()
  return NextResponse.json(list.map(c=> ({
    _id: String(c._id),
    productName: c.productName,
    qty: c.qty,
    unitPrice: c.unitPrice,
    total: c.total,
    debtorName: c.debtorName,
    debtorPhone: c.debtorPhone,
    dueDate: c.dueDate,
    status: c.status,
    employeeName: c.employeeName,
    createdAt: c.createdAt,
  })))
}

export async function POST(req: NextRequest){
  await dbConnect()
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { productId, qty, debtorName, debtorPhone, dueDate } = await req.json()
  if (!productId || !qty || !debtorName || !dueDate) return NextResponse.json({ error: 'Ibisabwa byose ntiyuzuye' }, { status: 400 })
  const p = await Product.findById(productId)
  if (!p) return NextResponse.json({ error: 'Igicuruzwa ntikibashije kuboneka' }, { status: 404 })
  if (p.quantity < qty) return NextResponse.json({ error: 'Ibicuruzwa bidahagije' }, { status: 400 })
  p.quantity -= qty
  await p.save()
  const total = qty * p.costPerUnit
  const credit = await Credit.create({
    productId: p._id,
    productName: p.name,
    qty,
    unitPrice: p.costPerUnit,
    total,
    debtorName,
    debtorPhone,
    dueDate: new Date(dueDate),
    status: 'idakishyuwe',
    employeeId: session._id !== 'admin' ? session._id : undefined,
    employeeName: session.name,
  })
  return NextResponse.json({ ok: true, id: String(credit._id) })
}

export async function PATCH(req: NextRequest){
  await dbConnect()
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  // Admin only to mark paid
  if (session.role !== 'admin') return NextResponse.json({ error: 'Utemerewe' }, { status: 403 })
  const { id, status } = await req.json()
  if (!id || !status) return NextResponse.json({ error: 'Ibisabwa byose ntiyuzuye' }, { status: 400 })
  await Credit.findByIdAndUpdate(id, { status })
  return NextResponse.json({ ok: true })
}
