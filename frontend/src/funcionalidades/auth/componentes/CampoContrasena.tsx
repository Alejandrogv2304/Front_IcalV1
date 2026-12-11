import { useState } from 'react'
import type { ComponentPropsWithRef } from 'react'

type Props = ComponentPropsWithRef<'input'> & {
  etiqueta: string
  error?: string
}

function IconoOjo() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden
    >
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function IconoOjoTachado() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden
    >
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" x2="22" y1="2" y2="22" />
    </svg>
  )
}

/** Campo de contraseña con botón mostrar/ocultar. Compartido por login y registro. */
export function CampoContrasena({ etiqueta, error, id, ...props }: Props) {
  const [visible, setVisible] = useState(false)
  const idCampo = id ?? 'contrasena'

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={idCampo} className="text-sm font-semibold">
        {etiqueta}
      </label>
      <div className="relative">
        <input
          id={idCampo}
          type={visible ? 'text' : 'password'}
          aria-invalid={error ? true : undefined}
          className="w-full rounded-[10px] border border-borde bg-lienzo px-3.5 py-3 pr-12 outline-none transition-[border-color,box-shadow] placeholder:text-tinta-2/70 focus:border-marca focus:ring-[3px] focus:ring-marca/20 aria-[invalid]:border-red-600 dark:border-borde-osc dark:bg-superficie-osc"
          {...props}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-tinta-2 transition-colors hover:bg-marca-suave hover:text-tinta dark:text-tinta-2-osc dark:hover:bg-marca-fuerte dark:hover:text-tinta-osc"
        >
          {visible ? <IconoOjoTachado /> : <IconoOjo />}
        </button>
      </div>
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
    </div>
  )
}
