import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next')
  const dashyUrl = process.env.NEXT_PUBLIC_DASHY_URL
  let target = dashyUrl ?? `${origin}/dashboard`

  if (next) {
    try {
      const candidate = new URL(next, origin)
      const allowedOrigins = new Set([origin])
      if (dashyUrl) allowedOrigins.add(new URL(dashyUrl).origin)
      if (allowedOrigins.has(candidate.origin)) target = candidate.toString()
    } catch {
      // Ignore malformed redirect destinations and use the default target.
    }
  }

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      return NextResponse.redirect(target)
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth`)
}
