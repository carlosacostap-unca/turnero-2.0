import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import type { Disponibilidad } from '@/lib/types/database'
import DisponibilidadForm from './DisponibilidadForm'
import { eliminarDisponibilidad } from './actions'

export const metadata: Metadata = {
  title: 'Disponibilidad | Turnero Jurídico',
}

const MESES = [
  '', 'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
]

const ESTADOS_LABEL: Record<string, string> = {
  disponible: 'disponible',
  reservado: 'reservado',
  bloqueado: 'bloqueado',
  cancelado: 'cancelado',
  atendido: 'atendido',
}

const ESTADOS_STYLE: Record<string, string> = {
  disponible: 'bg-secondary-container text-on-secondary-container',
  reservado: 'bg-tertiary-fixed text-on-tertiary-fixed',
  bloqueado: 'bg-surface-container-highest text-on-surface-variant',
  cancelado: 'bg-error-container text-on-error-container',
  atendido: 'bg-surface-container text-on-surface-variant',
}

function formatFecha(fecha: string) {
  const [year, month, day] = fecha.split('-')
  return `${parseInt(day)} de ${MESES[parseInt(month)]} de ${year}`
}

function formatHora(hora: string) {
  return hora.slice(0, 5)
}

function agruparPorFecha(slots: Disponibilidad[]) {
  return slots.reduce<Record<string, Disponibilidad[]>>((acc, slot) => {
    if (!acc[slot.fecha]) acc[slot.fecha] = []
    acc[slot.fecha].push(slot)
    return acc
  }, {})
}

export default async function DisponibilidadPage() {
  const supabase = await createClient()
  const hoy = new Date().toISOString().split('T')[0]

  const { data: slots } = await supabase
    .from('disponibilidad')
    .select('*')
    .gte('fecha', hoy)
    .order('fecha', { ascending: true })
    .order('hora_inicio', { ascending: true })

  const agrupados = agruparPorFecha((slots as Disponibilidad[]) ?? [])
  const fechas = Object.keys(agrupados).sort()

  return (
    <div className="p-8 md:p-12">
      <div className="mb-10">
        <h1 className="text-4xl font-headline font-bold text-on-surface mb-3">
          Disponibilidad
        </h1>
        <p className="text-on-surface-variant text-sm tracking-wide">
          Defina los horarios en los que estará disponible para atender turnos.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-12 items-start">
        {/* Formulario */}
        <div className="bg-surface-container-low p-8">
          <h2 className="text-lg font-headline font-bold text-on-surface mb-8">
            Agregar Horario
          </h2>
          <DisponibilidadForm />
        </div>

        {/* Lista */}
        <div>
          <h2 className="text-lg font-headline font-bold text-on-surface mb-8">
            Próximos Horarios
          </h2>

          {fechas.length === 0 ? (
            <div className="py-16 flex flex-col items-center gap-4 text-outline">
              <span className="material-symbols-outlined text-4xl">
                event_busy
              </span>
              <p className="text-sm uppercase tracking-widest">
                No hay disponibilidad cargada
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {fechas.map((fecha) => (
                <div key={fecha}>
                  <p className="text-xs uppercase tracking-widest text-outline font-semibold mb-4">
                    {formatFecha(fecha)}
                  </p>
                  <div className="space-y-2">
                    {agrupados[fecha].map((slot) => (
                      <div
                        key={slot.id}
                        className="flex items-center justify-between bg-surface-container-low px-6 py-4"
                      >
                        <div className="flex items-center gap-4">
                          <span className="material-symbols-outlined text-outline text-sm">
                            schedule
                          </span>
                          <span className="text-on-surface font-semibold text-sm">
                            {formatHora(slot.hora_inicio)} – {formatHora(slot.hora_fin)}
                          </span>
                          <span
                            className={`text-[10px] uppercase tracking-widest font-bold px-2 py-1 ${ESTADOS_STYLE[slot.estado] ?? 'bg-surface-container text-on-surface-variant'}`}
                          >
                            {ESTADOS_LABEL[slot.estado] ?? slot.estado}
                          </span>
                        </div>
                        {slot.estado === 'disponible' && (
                          <form action={eliminarDisponibilidad}>
                            <input type="hidden" name="id" value={slot.id} />
                            <button
                              type="submit"
                              title="Eliminar horario"
                              className="text-outline hover:text-error transition-colors"
                            >
                              <span className="material-symbols-outlined text-sm">
                                delete
                              </span>
                            </button>
                          </form>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
