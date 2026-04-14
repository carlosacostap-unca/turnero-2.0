'use client'

import { useActionState } from 'react'
import { crearDisponibilidad, type DisponibilidadState } from './actions'

function fechaHoy() {
  return new Date().toISOString().split('T')[0]
}

export default function DisponibilidadForm() {
  const [state, action, pending] = useActionState<DisponibilidadState, FormData>(
    crearDisponibilidad,
    undefined
  )

  return (
    <form action={action} className="space-y-6">
      {/* Fecha */}
      <div className="relative group">
        <label
          htmlFor="fecha"
          className="block text-xs uppercase tracking-widest text-outline mb-3 font-semibold"
        >
          Fecha
        </label>
        <div className="flex items-center bg-surface-container-highest">
          <span className="px-4 text-outline group-focus-within:text-tertiary-fixed-dim transition-colors">
            <span className="material-symbols-outlined">calendar_today</span>
          </span>
          <input
            id="fecha"
            name="fecha"
            type="date"
            min={fechaHoy()}
            required
            className="w-full bg-transparent border-none focus:ring-0 py-4 pr-4 text-on-surface font-sans"
          />
        </div>
        <div className="w-full h-0.5 bg-outline-variant group-focus-within:bg-tertiary-fixed-dim transition-all duration-500" />
      </div>

      {/* Horas */}
      <div className="grid grid-cols-2 gap-4">
        <div className="relative group">
          <label
            htmlFor="hora_inicio"
            className="block text-xs uppercase tracking-widest text-outline mb-3 font-semibold"
          >
            Hora inicio
          </label>
          <div className="flex items-center bg-surface-container-highest">
            <span className="px-4 text-outline group-focus-within:text-tertiary-fixed-dim transition-colors">
              <span className="material-symbols-outlined">schedule</span>
            </span>
            <input
              id="hora_inicio"
              name="hora_inicio"
              type="time"
              required
              className="w-full bg-transparent border-none focus:ring-0 py-4 pr-4 text-on-surface font-sans"
            />
          </div>
          <div className="w-full h-0.5 bg-outline-variant group-focus-within:bg-tertiary-fixed-dim transition-all duration-500" />
        </div>

        <div className="relative group">
          <label
            htmlFor="hora_fin"
            className="block text-xs uppercase tracking-widest text-outline mb-3 font-semibold"
          >
            Hora fin
          </label>
          <div className="flex items-center bg-surface-container-highest">
            <span className="px-4 text-outline group-focus-within:text-tertiary-fixed-dim transition-colors">
              <span className="material-symbols-outlined">schedule</span>
            </span>
            <input
              id="hora_fin"
              name="hora_fin"
              type="time"
              required
              className="w-full bg-transparent border-none focus:ring-0 py-4 pr-4 text-on-surface font-sans"
            />
          </div>
          <div className="w-full h-0.5 bg-outline-variant group-focus-within:bg-tertiary-fixed-dim transition-all duration-500" />
        </div>
      </div>

      {/* Error */}
      {state?.error && (
        <div
          role="alert"
          className="flex items-center gap-3 px-4 py-3 bg-error-container"
        >
          <span className="material-symbols-outlined text-on-error-container text-sm">
            error
          </span>
          <p className="text-on-error-container text-sm font-semibold">
            {state.error}
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full py-4 bg-gradient-to-br from-primary to-primary-container text-on-primary uppercase tracking-[0.2em] font-bold text-sm hover:opacity-90 active:scale-[0.98] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {pending ? 'Guardando...' : 'Agregar Horario'}
      </button>
    </form>
  )
}
