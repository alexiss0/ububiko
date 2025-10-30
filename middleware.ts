import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PROTECTED = [/^\/dashboard/, /^\/products/, /^\/sales/, /^\/employees/, /^\/reports/] as const

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const needsAuth = PROTECTED.some((re)=> re.test(pathname))
  if (!needsAuth) return NextResponse.next()
  const token = req.cookies.get('ububiko_token')?.value
  if (!token) {
    const url = new URL('/login', req.url)
    return NextResponse.redirect(url)
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next|api/auth|favicon.ico|assets).*)']
}
