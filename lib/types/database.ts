export type EstadoTurno =
  | 'disponible'
  | 'reservado'
  | 'cancelado'
  | 'atendido'
  | 'bloqueado'

export interface Disponibilidad {
  id: string
  fecha: string       // 'YYYY-MM-DD'
  hora_inicio: string // 'HH:MM:SS'
  hora_fin: string    // 'HH:MM:SS'
  estado: EstadoTurno
  created_at: string
}
