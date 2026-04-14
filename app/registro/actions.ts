'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export type RegisterState =
  | { error?: string; success?: string }
  | undefined

export async function register(
  prevState: RegisterState,
  formData: FormData
): Promise<RegisterState> {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const confirmPassword = formData.get('confirmPassword') as string

  if (!email || !password || !confirmPassword) {
    return { error: 'Por favor complete todos los campos.' }
  }

  if (password !== confirmPassword) {
    return { error: 'Las contraseñas no coinciden.' }
  }

  if (password.length < 8) {
    return { error: 'La contraseña debe tener al menos 8 caracteres.' }
  }

  const supabase = await createClient()

  const { error } = await supabase.auth.signUp({ email, password })

  if (error) {
    if (error.code === 'user_already_exists') {
      return { error: 'Ya existe una cuenta con ese correo electrónico.' }
    }
    return { error: 'Ocurrió un error al crear la cuenta. Intente nuevamente.' }
  }

  redirect('/login?registered=true')
}
