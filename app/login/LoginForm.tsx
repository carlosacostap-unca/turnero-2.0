'use client'

import { useActionState } from 'react'
import { login, type LoginState } from './actions'

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(
    login,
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
        <div className="flex justify-between items-end mb-3">
          <label
            htmlFor="password"
            className="block text-xs uppercase tracking-widest text-outline font-semibold"
          >
            Contraseña
          </label>
        </div>
        <div className="flex items-center bg-surface-container-highest transition-colors duration-300">
          <span className="px-4 text-outline group-focus-within:text-tertiary-fixed-dim transition-colors">
            <span className="material-symbols-outlined">lock</span>
          </span>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••••••"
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

      {/* Opciones */}
      <div className="flex items-center justify-between py-2">
        <label className="flex items-center space-x-3 cursor-pointer group">
          <div className="relative flex items-center">
            <input
              type="checkbox"
              name="remember"
              className="peer appearance-none w-5 h-5 bg-surface-container-highest border-none focus:ring-0 checked:bg-primary transition-all"
            />
            <span className="material-symbols-outlined absolute text-xs text-white opacity-0 peer-checked:opacity-100 left-1 transition-opacity pointer-events-none">
              check
            </span>
          </div>
          <span className="text-xs uppercase tracking-widest text-on-surface-variant group-hover:text-primary transition-colors">
            Mantener sesión
          </span>
        </label>
        <div className="flex items-center gap-2 text-outline">
          <span className="material-symbols-outlined text-sm">verified_user</span>
          <span className="text-[10px] uppercase tracking-widest font-bold">
            Cifrado 256-bit
          </span>
        </div>
      </div>

      {/* Botón de envío */}
      <button
        type="submit"
        disabled={pending}
        className="w-full py-5 bg-gradient-to-br from-primary to-primary-container text-on-primary uppercase tracking-[0.2em] font-bold text-sm shadow-[0_20px_50px_rgba(25,28,29,0.1)] hover:opacity-90 active:scale-[0.98] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {pending ? 'Verificando...' : 'Ingresar'}
      </button>
    </form>
  )
}
