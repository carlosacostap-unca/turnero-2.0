'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export type DisponibilidadState = { error?: string } | undefined

export async function crearDisponibilidad(
  prevState: DisponibilidadState,
  formData: FormData
): Promise<DisponibilidadState> {
  const fecha = formData.get('fecha') as string
  const hora_inicio = formData.get('hora_inicio') as string
  const hora_fin = formData.get('hora_fin') as string

  if (!fecha || !hora_inicio || !hora_fin) {
    return { error: 'Todos los campos son obligatorios.' }
  }

  if (hora_inicio >= hora_fin) {
    return { error: 'La hora de fin debe ser posterior a la hora de inicio.' }
  }

  const hoy = new Date().toISOString().split('T')[0]
  if (fecha < hoy) {
    return { error: 'No se puede cargar disponibilidad para fechas pasadas.' }
  }

  const supabase = await createClient()

  // RF-12: Prevención de superposición
  // Dos rangos se superponen si inicio_existente < fin_nuevo Y fin_existente > inicio_nuevo
  const { data: solapados, error: errorConsulta } = await supabase
    .from('disponibilidad')
    .select('id')
    .eq('fecha', fecha)
    .lt('hora_inicio', hora_fin)
    .gt('hora_fin', hora_inicio)
    .not('estado', 'eq', 'cancelado')

  if (errorConsulta) {
    return { error: 'Error al verificar disponibilidad existente.' }
  }

  if (solapados && solapados.length > 0) {
    return {
      error: 'El horario se superpone con una disponibilidad ya registrada.',
    }
  }

  const { error } = await supabase.from('disponibilidad').insert({
    fecha,
    hora_inicio,
    hora_fin,
    estado: 'disponible',
  })

  if (error) {
    return { error: 'Error al guardar la disponibilidad.' }
  }

  revalidatePath('/admin/disponibilidad')
  return undefined
}

export async function eliminarDisponibilidad(formData: FormData) {
  const id = formData.get('id') as string
  if (!id) return

  const supabase = await createClient()

  await supabase
    .from('disponibilidad')
    .delete()
    .eq('id', id)
    .eq('estado', 'disponible') // Solo se permite borrar slots aún no reservados

  revalidatePath('/admin/disponibilidad')
}
