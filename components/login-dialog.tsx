'use client'

import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, Eye, EyeOff, Loader2, LogIn, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

type Errors = { email?: string; password?: string }

const inputClass =
  'h-11 w-full rounded-lg border bg-background px-3 text-sm outline-none transition-shadow focus-visible:ring-3 focus-visible:ring-ring/40 aria-invalid:border-destructive'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function LoginDialog({ open, onOpenChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [showPassword, setShowPassword] = useState(false)
  const [status, setStatus] = useState<'idle' | 'pending' | 'success'>('idle')
  const [email, setEmail] = useState('')

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  function reset() {
    setErrors({})
    setShowPassword(false)
    setStatus('idle')
  }

  function handleSubmit(submitEvent: React.FormEvent<HTMLFormElement>) {
    submitEvent.preventDefault()
    if (status === 'pending') return

    const loginFormData = new FormData(submitEvent.currentTarget)
    const submittedEmail = String(loginFormData.get('email') ?? '').trim()
    const submittedPassword = String(loginFormData.get('password') ?? '')

    const validationErrors: Errors = {}
    if (!submittedEmail) validationErrors.email = 'Ingresa tu correo electrónico.'
    else if (!EMAIL_PATTERN.test(submittedEmail)) validationErrors.email = 'Ingresa un correo electrónico válido.'
    if (!submittedPassword) validationErrors.password = 'Ingresa tu contraseña.'
    else if (submittedPassword.length < 8) validationErrors.password = 'La contraseña debe tener al menos 8 caracteres.'
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setEmail(submittedEmail)
    setStatus('pending')
    setTimeout(() => setStatus('success'), 900)
  }

  return (
    <dialog
      ref={ref}
      onClose={() => {
        reset()
        onOpenChange(false)
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false)
      }}
      aria-labelledby="login-title"
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border bg-card/95 p-0 text-card-foreground shadow-2xl backdrop-blur-xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      <div className="flex flex-col gap-6 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="flex size-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <LogIn className="size-5" aria-hidden="true" />
            </span>
            <h2 id="login-title" className="mt-3 text-xl font-semibold tracking-tight">
              Acceso a Clientes
            </h2>
            <p className="text-sm text-muted-foreground">Ingresa a tu panel financiero de FinovaCorp.</p>
          </div>
          <Button variant="ghost" size="icon" aria-label="Cerrar" onClick={() => onOpenChange(false)}>
            <X aria-hidden="true" />
          </Button>
        </div>

        {status === 'success' ? (
          <div role="status" className="flex flex-col items-center gap-3 rounded-xl border border-accent/30 bg-accent/10 p-6 text-center">
            <CheckCircle2 className="size-8 text-accent" aria-hidden="true" />
            <p className="font-medium">Bienvenido de nuevo</p>
            <p className="text-sm text-muted-foreground break-all">Sesión iniciada como {email}</p>
            <Button className="mt-2 w-full" onClick={() => onOpenChange(false)}>
              Continuar
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="login-email" className="text-sm font-medium">
                Correo electrónico
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="nombre@empresa.com"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'login-email-error' : undefined}
                className={inputClass}
              />
              {errors.email && (
                <p id="login-email-error" className="text-xs text-destructive">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="text-sm font-medium">
                  Contraseña
                </label>
                <a href="#" className="text-xs font-medium text-accent hover:underline">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  aria-invalid={!!errors.password}
                  aria-describedby={errors.password ? 'login-password-error' : undefined}
                  className={`${inputClass} pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((isPasswordVisible) => !isPasswordVisible)}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
                </button>
              </div>
              {errors.password && (
                <p id="login-password-error" className="text-xs text-destructive">
                  {errors.password}
                </p>
              )}
            </div>

            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <input type="checkbox" name="remember" className="size-4 rounded accent-[var(--accent)]" />
              Mantener sesión iniciada
            </label>

            <Button type="submit" size="lg" className="mt-2 w-full" disabled={status === 'pending'}>
              {status === 'pending' ? (
                <Loader2 data-icon="inline-start" className="animate-spin" aria-hidden="true" />
              ) : (
                <LogIn data-icon="inline-start" aria-hidden="true" />
              )}
              {status === 'pending' ? 'Verificando...' : 'Entrar'}
            </Button>
          </form>
        )}
      </div>
    </dialog>
  )
}
