import { useState } from 'react'
import type { ComponentPropsWithRef } from 'react'

type Props = ComponentPropsWithRef<'input'> & {
  etiqueta: string
  error?: string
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
          className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg hover:bg-marca-suave dark:hover:bg-marca-fuerte"
        >
          {visible ? '🙈' : '👁️'}
        </button>
      </div>
      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
    </div>
  )
}
