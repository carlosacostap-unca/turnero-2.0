import type { Metadata } from 'next'
import Link from 'next/link'
import LoginForm from './LoginForm'

export const metadata: Metadata = {
  title: 'Acceso | Turnero Jurídico',
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ registered?: string }>
}) {
  const { registered } = await searchParams
  return (
    <main className="min-h-screen flex flex-col md:flex-row">
      {/* Panel lateral de branding */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-primary to-primary-container relative overflow-hidden items-center justify-center p-20">
        <div className="z-10 relative max-w-lg">
          <div className="text-tertiary-fixed-dim mb-8">
            <span className="material-symbols-outlined text-5xl">gavel</span>
          </div>
          <h1 className="text-surface-container-lowest font-headline text-6xl font-bold leading-tight tracking-tighter mb-6">
            Consultorio Jurídico
          </h1>
          <p className="text-primary-fixed-dim text-lg font-light leading-relaxed tracking-wide opacity-80 italic font-headline">
            &ldquo;La justicia es la voluntad constante y perpetua de dar a cada
            uno lo que le corresponde.&rdquo;
          </p>
          <div className="mt-12 w-24 h-1 bg-tertiary-fixed-dim" />
        </div>
      </div>

      {/* Panel del formulario */}
      <div className="flex-1 flex items-center justify-center p-8 md:p-24 bg-surface-container-low">
        <div className="w-full max-w-md">
          {/* Branding para móvil */}
          <div className="md:hidden mb-12">
            <h2 className="text-3xl font-headline font-bold tracking-tighter text-primary">
              Consultorio Jurídico
            </h2>
          </div>

          <div className="mb-12">
            <h3 className="text-4xl font-headline font-bold text-on-surface mb-4">
              Acceso Seguro
            </h3>
            <p className="text-on-surface-variant font-body text-sm tracking-wide">
              Ingrese sus credenciales para acceder al panel de administración.
            </p>
          </div>

          {registered && (
            <div
              role="status"
              className="flex items-center gap-3 px-4 py-3 bg-secondary-container mb-8"
            >
              <span className="material-symbols-outlined text-on-secondary-container text-sm">
                check_circle
              </span>
              <p className="text-on-secondary-container text-sm font-semibold">
                Cuenta creada correctamente. Puede iniciar sesión.
              </p>
            </div>
          )}

          <LoginForm />

          {/* Enlace a registro */}
          <div className="mt-10 flex items-center gap-2">
            <span className="text-xs uppercase tracking-widest text-outline">
              ¿No tiene una cuenta?
            </span>
            <Link
              href="/registro"
              className="text-xs uppercase tracking-widest text-on-tertiary-container hover:text-tertiary font-bold transition-colors"
            >
              Registrarse
            </Link>
          </div>

          {/* Pie de página */}
          <div className="mt-12 pt-8 border-t border-outline-variant/30 flex flex-col gap-4">
            <p className="text-[10px] uppercase tracking-widest text-outline leading-loose">
              Portal de acceso restringido. Este sistema es de uso exclusivo del
              abogado autorizado. Toda actividad es registrada y monitoreada.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
