import { NextRequest, NextResponse } from 'next/server'
import { signSession, verifyAdmin, verifyEmployee } from '@/lib/auth'

export async function POST(req: NextRequest){
  const { email, password } = await req.json()
  let user = await verifyAdmin(email, password)
  if (!user) user = await verifyEmployee(email, password)
  if (!user) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
  const token = signSession(user)
  const res = NextResponse.json({ ok: true })
  res.cookies.set('ububiko_token', token, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60*60*24*7 })
  return res
}

export async function DELETE(){
  const res = NextResponse.json({ ok: true })
  res.cookies.set('ububiko_token', '', { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 0 })
  return res
}
