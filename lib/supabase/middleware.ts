import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

function getDashyBaseUrl() {
  const dashyUrl = process.env.NEXT_PUBLIC_DASHY_URL ?? (process.env.NODE_ENV === 'development' ? 'http://localhost:3003' : null)
  if (!dashyUrl) return null
  return dashyUrl
}

function getDashyTarget(request: NextRequest) {
  const base = getDashyBaseUrl()
  if (!base) return null
  const pathname = request.nextUrl.pathname

  if (!pathname.startsWith('/dashboard')) {
    return base
  }

  const remainder = pathname.replace(/^\/dashboard/, '') || '/'
  const query = request.nextUrl.search
  return `${base}${remainder}${query}`
}

export async function updateSession(request: NextRequest) {
  const dashyBase = getDashyBaseUrl()

  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const redirect = (target: string | URL) => {
    const response = NextResponse.redirect(target)
    supabaseResponse.cookies.getAll().forEach(cookie => response.cookies.set(cookie))
    return response
  }

  let eligible = false
  if (user) {
    const { data: profile, error } = await supabase.from('users')
      .select('role, status').eq('id', user.id).maybeSingle()
    eligible = !error && profile?.status === 'active' && ['admin', 'super_admin', 'client'].includes(profile.role)
  }

  // Protect /dashboard routes — redirect to /login if not authenticated
  if ((!user || !eligible) && request.nextUrl.pathname.startsWith('/dashboard')) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return redirect(url)
  }

  // Route authenticated users to Dashy dashboard
  if (eligible && request.nextUrl.pathname.startsWith('/dashboard')) {
    const target = getDashyTarget(request)
    if (target) {
      return redirect(target)
    }
  }

  // Redirect authenticated users away from /login to Dashy
  if (eligible && request.nextUrl.pathname === '/login') {
    if (dashyBase) {
      return redirect(dashyBase)
    }

    const url = request.nextUrl.clone()
    url.pathname = '/dashboard'
    return redirect(url)
  }

  return supabaseResponse
}
