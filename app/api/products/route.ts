import { NextRequest, NextResponse } from 'next/server'
import { dbConnect } from '@/lib/db'
import Product from '@/models/Product'

export async function GET(){
  await dbConnect()
  const products = await Product.find().sort({ createdAt: -1 }).lean()
  return NextResponse.json(products)
}

export async function POST(req: NextRequest){
  await dbConnect()
  const body = await req.json()
  const getNum = (v: any, d = 0) => {
    const n = Number(v)
    return Number.isFinite(n) ? n : d
  }
  const data: any = {
    name: body.name,
    category: body.category,
    description: body.description,
    costPerUnit: getNum(body.costPerUnit, 0),
    quantity: getNum(body.quantity, 0),
    imageUrl: body.imageUrl,
    packetName: body.packetName,
    unitsPerPacket: body.unitsPerPacket != null ? getNum(body.unitsPerPacket, undefined as any) : undefined,
    pricePerPacket: body.pricePerPacket != null ? getNum(body.pricePerPacket, undefined as any) : undefined,
  }
  if (!data.name || !data.category) return NextResponse.json({ error: 'Missing name/category' }, { status: 400 })
  if (!Number.isFinite(data.costPerUnit) || !Number.isFinite(data.quantity)) return NextResponse.json({ error: 'Invalid numeric fields' }, { status: 400 })
  const p = await Product.create(data)
  return NextResponse.json(p)
}
