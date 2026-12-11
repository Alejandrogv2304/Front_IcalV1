import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { useRecuperar } from '../api'
import { TarjetaAuth } from '../componentes/TarjetaAuth'
import { esquemaRecuperar } from '../esquemas'
import type { FormularioRecuperar } from '../esquemas'

export function RecuperarPagina() {
  const recuperar = useRecuperar()
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<FormularioRecuperar>({ resolver: zodResolver(esquemaRecuperar) })

  const enviar = handleSubmit(async (datos) => {
    await recuperar.mutateAsync(datos)
  })

  return (
    <TarjetaAuth activo="recuperar" saludo="recupera tu acceso">
      {recuperar.isSuccess ? (
        <div className="flex flex-col gap-4">
          <p className="text-lg font-semibold">Revisa tu correo</p>
          <p className="text-tinta-2 dark:text-tinta-2-osc">
            Si <span className="font-semibold text-tinta dark:text-tinta-osc">{getValues('correo')}</span>{' '}
            tiene una cuenta, te enviamos un enlace para crear una contraseña nueva. El enlace vence en
            30 minutos.
          </p>
          <p className="text-sm text-tinta-2 dark:text-tinta-2-osc">
            ¿No te llegó? Revisa la carpeta de spam o inténtalo de nuevo en unos minutos.
          </p>
          <Link
            to="/login"
            className="mt-2 rounded-[10px] bg-marca px-4 py-3 text-center font-semibold text-white transition-colors hover:bg-marca-fuerte"
          >
            Volver a iniciar sesión
          </Link>
        </div>
      ) : (
        <form onSubmit={enviar} noValidate className="flex flex-col gap-4.5">
          <p className="text-tinta-2 dark:text-tinta-2-osc">
            Escribe el correo de tu cuenta y te enviamos un enlace para restablecer tu contraseña.
          </p>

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
              <p className="text-sm text-red-600 dark:text-red-400">{errors.correo.message}</p>
            )}
          </div>

          {recuperar.isError && (
            <p className="rounded-[10px] border border-red-500/35 bg-red-600/10 px-3.5 py-2.5 text-sm text-red-700 dark:text-red-300">
              No pudimos enviar el enlace. Inténtalo de nuevo.
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 rounded-[10px] bg-marca px-4 py-3 font-semibold text-white transition-colors hover:bg-marca-fuerte disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Enviando…' : 'Enviar enlace'}
          </button>
        </form>
      )}
    </TarjetaAuth>
  )
}
