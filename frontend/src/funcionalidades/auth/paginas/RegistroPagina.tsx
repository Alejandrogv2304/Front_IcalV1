import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useRegistro } from '../api'
import { CampoContrasena } from '../componentes/CampoContrasena'
import { TarjetaAuth } from '../componentes/TarjetaAuth'
import { esquemaRegistro } from '../esquemas'
import type { FormularioRegistro } from '../esquemas'

export function RegistroPagina() {
  const navigate = useNavigate()
  const registro = useRegistro()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormularioRegistro>({ resolver: zodResolver(esquemaRegistro) })

  const enviar = handleSubmit(async ({ nombre, correo, contrasena }) => {
    await registro.mutateAsync({ nombre, correo, contrasena })
    navigate('/estudiante')
  })

  return (
    <TarjetaAuth activo="registro" saludo="crea tu cuenta">
      <form onSubmit={enviar} noValidate className="flex flex-col gap-4.5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="nombre" className="text-sm font-semibold">
              Nombre
            </label>
            <input
              id="nombre"
              type="text"
              autoComplete="name"
              placeholder="Tu nombre"
              aria-invalid={errors.nombre ? true : undefined}
              className="w-full rounded-[10px] border border-borde bg-lienzo px-3.5 py-3 outline-none transition-[border-color,box-shadow] placeholder:text-tinta-2/70 focus:border-marca focus:ring-[3px] focus:ring-marca/20 aria-[invalid]:border-red-600 dark:border-borde-osc dark:bg-superficie-osc"
              {...register('nombre')}
            />
            {errors.nombre && (
              <p className="text-sm text-red-600 dark:text-red-400">
                {errors.nombre.message}
              </p>
            )}
          </div>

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
            id="contrasena"
            etiqueta="Contraseña"
            autoComplete="new-password"
            placeholder="Mínimo 8 caracteres"
            error={errors.contrasena?.message}
            {...register('contrasena')}
          />

          <CampoContrasena
            id="confirmar"
            etiqueta="Confirmar contraseña"
            autoComplete="new-password"
            placeholder="Repite la contraseña"
            error={errors.confirmar?.message}
            {...register('confirmar')}
          />

          {registro.isError && (
            <p className="rounded-[10px] border border-red-500/35 bg-red-600/10 px-3.5 py-2.5 text-sm text-red-700 dark:text-red-300">
              {registro.error.message}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 rounded-[10px] bg-marca px-4 py-3 font-semibold text-white transition-colors hover:bg-marca-fuerte disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Creando cuenta…' : 'Crear cuenta'}
          </button>
        </form>
    </TarjetaAuth>
  )
}
