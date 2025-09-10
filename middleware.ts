import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from './src/utils/supabase/middleware'

export async function middleware(request: NextRequest) {
  // Skip middleware for debug page
  if (request.nextUrl.pathname === '/debug') {
    return NextResponse.next()
  }
  
  try {
    return await updateSession(request)
  } catch (error) {
    console.error('Middleware error:', error)
    return NextResponse.next()
  }
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|debug|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}