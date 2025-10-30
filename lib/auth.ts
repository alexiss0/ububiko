import { cookies } from 'next/headers'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { dbConnect } from './db'
import Employee from '@/models/Employee'

const JWT_SECRET = process.env.JWT_SECRET as string

export type Role = 'admin' | 'employee'

export async function verifyAdmin(email: string, password: string) {
  const ok = email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASS
  if (!ok) return null
  return { _id: 'admin', name: 'Admin', email, role: 'admin' as Role }
}

export async function verifyEmployee(email: string, password: string) {
  await dbConnect()
  const user = await Employee.findOne({ email }).select('+password')
  if (!user) return null
  const match = await bcrypt.compare(password, user.password)
  if (!match) return null
  return { _id: String(user._id), name: user.name, email: user.email, role: 'employee' as Role }
}

export function signSession(payload: { _id: string; name: string; email: string; role: Role }) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' })
}

export function verifySession(token: string) {
  try { return jwt.verify(token, JWT_SECRET) as any } catch { return null }
}

export async function getSession() {
  const cookieStore = await cookies()
  const token = cookieStore.get('ububiko_token')?.value
  if (!token) return null
  return verifySession(token)
}

export function requireRole(session: any, role: Role) {
  return session && session.role === role
}
