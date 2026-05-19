import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'

export default auth((req) => {
  const { pathname } = req.nextUrl
  const isLoggedIn = !!req.auth
  const isAdmin = (req.auth?.user as any)?.role === 'admin'
  const isAdminRoute = pathname.startsWith('/admin')
  const isAuthRoute = pathname.startsWith('/auth')
  const isAdminApi = pathname.startsWith('/api/admin')
  const isSetupRoute = pathname === '/admin/setup'

  // Allow setup page for everyone
  if (isSetupRoute) return NextResponse.next()

  // Protect admin routes
  if (isAdminRoute && !isLoggedIn) {
    const loginUrl = new URL('/auth/login', req.url)
    loginUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Protect admin API routes
  if (isAdminApi && !isAdmin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Redirect logged-in users away from auth pages
  if (isAuthRoute && isLoggedIn) {
    const callbackUrl = req.nextUrl.searchParams.get('callbackUrl') || '/'
    return NextResponse.redirect(new URL(callbackUrl, req.url))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ['/admin/:path*', '/auth/:path*', '/api/admin/:path*'],
}
