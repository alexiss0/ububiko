import { NextRequest, NextResponse } from 'next/server'
import { dbConnect } from '@/lib/db'
import Employee from '@/models/Employee'
import { getSession, requireRole } from '@/lib/auth'

export async function GET(){
  await dbConnect()
  const list = await Employee.find().lean()
  return NextResponse.json(list)
}

export async function POST(req: NextRequest){
  await dbConnect()
  const session = await getSession()
  if (!session || !requireRole(session, 'admin')) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { name, email, password } = await req.json()
  if (!name || !email || !password) return NextResponse.json({ error: 'Missing name/email/password' }, { status: 400 })
  try {
    const created = await Employee.create({ name, email, password })
    return NextResponse.json(created)
  } catch (err: any) {
    if (err?.code === 11000) {
      return NextResponse.json({ error: 'Email already exists' }, { status: 409 })
    }
    return NextResponse.json({ error: 'Failed to create employee' }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest){
  await dbConnect()
  const session = await getSession()
  if (!session || !requireRole(session, 'admin')) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })
  await Employee.findByIdAndDelete(id)
  return NextResponse.json({ ok: true })
}
