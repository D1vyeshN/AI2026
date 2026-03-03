import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from './lib/auth-middleware'

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Public routes that don't require authentication
  const publicRoutes = ['/login', '/signup', '/forgot-password', '/']
  const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route))
  
  // API routes
  const isApiRoute = pathname.startsWith('/api/')
  
  // Static assets
  const isStaticAsset = pathname.startsWith('/_next/') || pathname.startsWith('/static/')
  
  // Skip proxy for public routes, static assets, and API routes (they handle their own auth)
  if (isPublicRoute || isStaticAsset || isApiRoute) {
    return NextResponse.next()
  }
  
  // Verify token for protected routes
  const user = await verifyToken(request)
  
  if (!user) {
    // Redirect to login for protected routes
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }
  
  // Add user info to headers for server components
  const response = NextResponse.next()
  response.headers.set('x-user-id', user.uid)
  response.headers.set('x-user-email', user.email)
  
  return response
}
