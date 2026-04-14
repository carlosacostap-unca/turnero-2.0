import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { logout } from './actions'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data } = await supabase.auth.getClaims()

  if (!data?.claims) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <header className="bg-primary">
        <div className="px-8 md:px-12 py-5 flex items-center justify-between">
          <Link
            href="/admin"
            className="flex items-center gap-3 text-on-primary"
          >
            <span className="material-symbols-outlined text-tertiary-fixed-dim">
              gavel
            </span>
            <span className="font-headline font-bold tracking-tight text-lg">
              Consultorio Jurídico
            </span>
          </Link>
          <nav className="flex items-center gap-8">
            <Link
              href="/admin/disponibilidad"
              className="text-[11px] uppercase tracking-widest text-primary-fixed-dim hover:text-on-primary transition-colors font-semibold"
            >
              Disponibilidad
            </Link>
            <form action={logout}>
              <button
                type="submit"
                className="text-[11px] uppercase tracking-widest text-primary-fixed-dim hover:text-on-primary transition-colors font-semibold"
              >
                Cerrar sesión
              </button>
            </form>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  )
}
