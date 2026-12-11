import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { useLogin } from '../api'
import { CampoContrasena } from '../componentes/CampoContrasena'
import { TarjetaAuth } from '../componentes/TarjetaAuth'
import { esquemaLogin } from '../esquemas'
import type { FormularioLogin } from '../esquemas'

export function LoginPagina() {
  const navigate = useNavigate()
  const login = useLogin()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormularioLogin>({ resolver: zodResolver(esquemaLogin) })

  const enviar = handleSubmit(async (datos) => {
    await login.mutateAsync(datos)
    navigate('/estudiante')
  })

  return (
    <TarjetaAuth activo="login" saludo="¡qué bueno verte!">
      <form onSubmit={enviar} noValidate className="flex flex-col gap-4.5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="correo" className="text-sm font-semibold">
              Correo
            </label>
            <input
              id="correo"
              type="email"
              autoComplete="email"
              placeholder="tucorreo@ejemplo.com"
              aria-invalid={errors.correo ? true : undefined}
              className="w-full rounded-[10px] border border-borde bg-lienzo px-3.5 py-3 outline-none transition-[border-color,box-shadow] placeholder:text-tinta-2/70 focus:border-marca focus:ring-[3px] focus:ring-marca/20 aria-[invalid]:border-red-600 dark:border-borde-osc dark:bg-superficie-osc"
              {...register('correo')}
            />
            {errors.correo && (
              <p className="text-sm text-red-600 dark:text-red-400">
                {errors.correo.message}
              </p>
            )}
          </div>

          <CampoContrasena
            etiqueta="Contraseña"
            autoComplete="current-password"
            placeholder="••••••••"
            error={errors.contrasena?.message}
            {...register('contrasena')}
          />

          <Link
            to="/recuperar"
            className="-mt-2 self-end text-sm font-semibold text-marca hover:underline dark:text-acento"
          >
            ¿Olvidaste tu contraseña?
          </Link>

          {login.isError && (
            <p className="rounded-[10px] border border-red-500/35 bg-red-600/10 px-3.5 py-2.5 text-sm text-red-700 dark:text-red-300">
              {login.error.message}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 rounded-[10px] bg-marca px-4 py-3 font-semibold text-white transition-colors hover:bg-marca-fuerte disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Entrando…' : 'Entrar'}
          </button>
        </form>
    </TarjetaAuth>
  )
}
