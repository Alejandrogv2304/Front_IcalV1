import { useState } from 'react'
import argus from '../../assets/argus_estudiando.png'

const OPCIONES = [
  { letra: 'A', texto: 'Aumenta a medida que crece la muestra' },
  { letra: 'B', texto: 'Se mantiene constante e igual a la media' },
  { letra: 'C', texto: 'Disminuye a medida que crece la muestra' },
  { letra: 'D', texto: 'No depende del tamaño de la muestra' },
]
const CORRECTA = 'C'

/** Demostración interactiva de un simulacro, presentada por Argus.
 *  Es el elemento protagonista del hero: muestra el producto en acción. */
export function TarjetaPregunta() {
  const [elegida, setElegida] = useState<string | null>(null)

  return (
    <div className="pestana w-full max-w-md border-2 border-tinta bg-superficie p-6 shadow-[8px_8px_0_0_var(--color-marca)] sm:p-7 dark:border-borde-osc dark:bg-superficie-osc dark:shadow-[8px_8px_0_0_var(--color-acento)]">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2.5">
          <img
            src={argus}
            alt="Argus"
            className="h-9 w-9 border-2 border-tinta object-cover object-top dark:border-borde-osc"
          />
          <span className="text-sm font-bold">Argus te pregunta</span>
        </span>
        <span className="inline-flex items-center gap-1.5 border-2 border-tinta bg-acento px-2.5 py-1 text-sm font-bold tabular-nums text-tinta dark:border-borde-osc">
          01:42
        </span>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <span className="text-xs font-bold uppercase tracking-wide text-tinta-2 dark:text-tinta-2-osc">
          Pregunta 3 / 50
        </span>
        <div className="h-2 flex-1 border border-tinta bg-lienzo dark:border-borde-osc dark:bg-lienzo-osc">
          <div className="h-full w-[6%] bg-marca" />
        </div>
      </div>

      <p className="mt-5 text-base font-bold leading-snug sm:text-lg">
        En un muestreo aleatorio, ¿qué ocurre con el error estándar de la media?
      </p>

      <ul className="mt-5 flex flex-col gap-2.5">
        {OPCIONES.map((o) => {
          const seleccionada = elegida === o.letra
          const esCorrecta = o.letra === CORRECTA
          const mostrarEstado = elegida !== null && (seleccionada || esCorrecta)
          const estado = mostrarEstado
            ? esCorrecta
              ? 'border-marca bg-marca-suave dark:bg-marca-fuerte/50'
              : 'border-red-500 bg-red-500/10'
            : 'border-borde hover:border-tinta hover:-translate-y-0.5 dark:border-borde-osc dark:hover:border-acento'
          return (
            <li key={o.letra}>
              <button
                type="button"
                onClick={() => setElegida(o.letra)}
                aria-pressed={seleccionada}
                className={`flex w-full items-center gap-3 border-2 px-3.5 py-2.5 text-left transition-all ${estado}`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center border-2 text-sm font-bold ${
                    mostrarEstado && esCorrecta
                      ? 'border-marca bg-marca text-white'
                      : 'border-tinta text-tinta dark:border-borde-osc dark:text-tinta-osc'
                  }`}
                >
                  {o.letra}
                </span>
                <span className="text-sm font-medium">{o.texto}</span>
              </button>
            </li>
          )
        })}
      </ul>

      <p
        className="mt-4 min-h-5 text-sm font-semibold text-tinta-2 dark:text-tinta-2-osc"
        role="status"
        aria-live="polite"
      >
        {elegida === null
          ? 'Toca una opción y comprueba tu respuesta.'
          : elegida === CORRECTA
            ? '¡Correcto! Así se practica. 🐾'
            : 'Casi. La respuesta era la C. Sigue practicando.'}
      </p>
    </div>
  )
}
