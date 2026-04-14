import Link from 'next/link'

export default function AdminPage() {
  return (
    <div className="p-8 md:p-12">
      <div className="mb-10">
        <h1 className="text-4xl font-headline font-bold text-on-surface mb-3">
          Panel de Administración
        </h1>
        <p className="text-on-surface-variant text-sm tracking-wide">
          Gestione la disponibilidad y los turnos del consultorio.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link
          href="/admin/disponibilidad"
          className="group p-8 bg-surface-container-low hover:bg-surface-container transition-colors"
        >
          <div className="text-tertiary-fixed-dim mb-4">
            <span className="material-symbols-outlined text-3xl">
              calendar_month
            </span>
          </div>
          <h2 className="text-lg font-headline font-bold text-on-surface mb-2">
            Disponibilidad
          </h2>
          <p className="text-on-surface-variant text-sm">
            Cargue y administre los horarios disponibles para turnos.
          </p>
        </Link>
      </div>
    </div>
  )
}
