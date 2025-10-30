import { NextRequest, NextResponse } from 'next/server'
import { dbConnect } from '@/lib/db'
import Product from '@/models/Product'
import Sale from '@/models/Sale'
import { getSession } from '@/lib/auth'

export async function GET(){
  await dbConnect()
  const sales = await Sale.find().sort({ createdAt: -1 }).lean()
  return NextResponse.json(sales)
}

export async function POST(req: NextRequest){
  await dbConnect()
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { productId, qty } = await req.json()
  if (!productId || !qty) return NextResponse.json({ error: 'Missing productId/qty' }, { status: 400 })

  const p = await Product.findById(productId)
  if (!p) return NextResponse.json({ error: 'Product not found' }, { status: 404 })
  if (p.quantity < qty) return NextResponse.json({ error: 'Insufficient stock' }, { status: 400 })

  p.quantity -= qty
  await p.save()

  const total = qty * p.costPerUnit
  const sale = await Sale.create({
    productId: p._id,
    productName: p.name,
    qty,
    pricePerUnit: p.costPerUnit,
    total,
    employeeId: session._id !== 'admin' ? session._id : undefined,
    employeeName: session.name,
    date: new Date()
  })

  return NextResponse.json(sale)
}
