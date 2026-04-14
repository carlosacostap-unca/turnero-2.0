import type { Metadata } from 'next'
import Link from 'next/link'
import RegisterForm from './RegisterForm'

export const metadata: Metadata = {
  title: 'Registro | Turnero Jurídico',
}

export default function RegisterPage() {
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
              Crear Cuenta
            </h3>
            <p className="text-on-surface-variant font-body text-sm tracking-wide">
              Registre sus credenciales para acceder al sistema de gestión de
              turnos.
            </p>
          </div>

          <RegisterForm />

          {/* Enlace al login */}
          <div className="mt-10 flex items-center gap-2">
            <span className="text-xs uppercase tracking-widest text-outline">
              ¿Ya tiene una cuenta?
            </span>
            <Link
              href="/login"
              className="text-xs uppercase tracking-widest text-on-tertiary-container hover:text-tertiary font-bold transition-colors"
            >
              Ingresar
            </Link>
          </div>

          {/* Pie de página */}
          <div className="mt-12 pt-8 border-t border-outline-variant/30">
            <p className="text-[10px] uppercase tracking-widest text-outline leading-loose">
              Portal de acceso restringido. Este sistema es de uso exclusivo del
              abogado autorizado.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
