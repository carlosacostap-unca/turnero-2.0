'use client'

import { useActionState } from 'react'
import { register, type RegisterState } from './actions'

export default function RegisterForm() {
  const [state, action, pending] = useActionState<RegisterState, FormData>(
    register,
    undefined
  )

  return (
    <form action={action} className="space-y-8">
      {/* Campo de correo electrónico */}
      <div className="relative group">
        <label
          htmlFor="email"
          className="block text-xs uppercase tracking-widest text-outline mb-3 font-semibold"
        >
          Correo Electrónico
        </label>
        <div className="flex items-center bg-surface-container-highest transition-colors duration-300">
          <span className="px-4 text-outline group-focus-within:text-tertiary-fixed-dim transition-colors">
            <span className="material-symbols-outlined">person</span>
          </span>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="abogado@estudio.com"
            className="w-full bg-transparent border-none focus:ring-0 py-4 pr-4 text-on-surface placeholder:text-outline-variant font-sans"
          />
        </div>
        <div className="w-full h-0.5 bg-outline-variant group-focus-within:bg-tertiary-fixed-dim transition-all duration-500" />
      </div>

      {/* Campo de contraseña */}
      <div className="relative group">
        <label
          htmlFor="password"
          className="block text-xs uppercase tracking-widest text-outline mb-3 font-semibold"
        >
          Contraseña
        </label>
        <div className="flex items-center bg-surface-container-highest transition-colors duration-300">
          <span className="px-4 text-outline group-focus-within:text-tertiary-fixed-dim transition-colors">
            <span className="material-symbols-outlined">lock</span>
          </span>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="Mínimo 8 caracteres"
            className="w-full bg-transparent border-none focus:ring-0 py-4 pr-4 text-on-surface placeholder:text-outline-variant font-sans"
          />
        </div>
        <div className="w-full h-0.5 bg-outline-variant group-focus-within:bg-tertiary-fixed-dim transition-all duration-500" />
      </div>

      {/* Confirmar contraseña */}
      <div className="relative group">
        <label
          htmlFor="confirmPassword"
          className="block text-xs uppercase tracking-widest text-outline mb-3 font-semibold"
        >
          Confirmar Contraseña
        </label>
        <div className="flex items-center bg-surface-container-highest transition-colors duration-300">
          <span className="px-4 text-outline group-focus-within:text-tertiary-fixed-dim transition-colors">
            <span className="material-symbols-outlined">lock_reset</span>
          </span>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="Repita su contraseña"
            className="w-full bg-transparent border-none focus:ring-0 py-4 pr-4 text-on-surface placeholder:text-outline-variant font-sans"
          />
        </div>
        <div className="w-full h-0.5 bg-outline-variant group-focus-within:bg-tertiary-fixed-dim transition-all duration-500" />
      </div>

      {/* Mensaje de error */}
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

      {/* Botón de envío */}
      <button
        type="submit"
        disabled={pending}
        className="w-full py-5 bg-gradient-to-br from-primary to-primary-container text-on-primary uppercase tracking-[0.2em] font-bold text-sm shadow-[0_20px_50px_rgba(25,28,29,0.1)] hover:opacity-90 active:scale-[0.98] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {pending ? 'Creando cuenta...' : 'Crear Cuenta'}
      </button>
    </form>
  )
}
