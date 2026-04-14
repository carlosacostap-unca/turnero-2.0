import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request })

  // Con Fluid compute, no usar esta instancia en una variable global.
  // Siempre crear una nueva por cada request.
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
          Object.entries(headers).forEach(([key, value]) =>
            supabaseResponse.headers.set(key, value)
          )
        },
      },
    }
  )

  // No ejecutar código entre createServerClient y getClaims().
  // Un error aquí puede hacer difícil debuggear cierres de sesión aleatorios.
  const { data } = await supabase.auth.getClaims()
  const user = data?.claims

  // Redirigir a /admin si el usuario autenticado intenta acceder al login
  if (user && request.nextUrl.pathname.startsWith('/login')) {
    const url = request.nextUrl.clone()
    url.pathname = '/admin'
    return NextResponse.redirect(url)
  }

  // IMPORTANTE: Devolver supabaseResponse tal como está para no romper
  // la sincronización de cookies entre navegador y servidor.
  return supabaseResponse
}
