import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import argus from '../../../assets/argus_estudiando.png'

type Props = {
  activo: 'login' | 'registro' | 'recuperar'
  saludo: string
  children: ReactNode
}

/** Tarjeta dividida (imagen + formulario) con pestañas Login/SignUp.
 *  Compartida por las páginas de login y registro. */
export function TarjetaAuth({ activo, saludo, children }: Props) {
  return (
    <div className="flex items-center justify-center px-4 py-12 sm:py-20">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-[18px] border border-borde bg-superficie shadow-[0_20px_60px_rgba(16,24,40,0.12)] md:min-h-[620px] md:grid-cols-2 dark:border-borde-osc dark:bg-superficie-osc">
        {/* Panel de marca (oculto en móvil). Degradado propio + foto como textura:
            si la foto no carga, el panel sigue viéndose intencional. */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-marca to-marca-fuerte p-8 text-white md:flex">
          <img
            src={argus}
            alt="Argus, la mascota de la plataforma, estudiando para el ICFES"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
          {/* Velo para que el texto siga legible sobre la foto. */}
          <div className="absolute inset-0 bg-gradient-to-t from-marca-fuerte/80 via-transparent to-marca-fuerte/40" />
          <span className="relative font-display text-2xl font-extrabold tracking-tight drop-shadow">
            Argus
          </span>
          <p className="relative font-display text-xl font-bold leading-tight drop-shadow">
            Cada simulacro te acerca a tu meta.
          </p>
        </div>

        {/* Panel de formulario */}
        <div className="p-8 sm:p-10">
          <h1 className="font-display text-3xl font-extrabold tracking-tight">
            Hola, <span className="font-normal text-tinta-2 dark:text-tinta-2-osc">{saludo}</span>
          </h1>

          {activo === 'recuperar' ? (
            <div className="mt-6 mb-8">
              <Link
                to="/login"
                className="text-sm font-semibold text-marca hover:underline dark:text-acento"
              >
                ← Volver a iniciar sesión
              </Link>
            </div>
          ) : (
            <nav className="mt-6 mb-8 flex items-center gap-7 font-display text-xl font-semibold">
              <Link
                to="/login"
                aria-current={activo === 'login' ? 'page' : undefined}
                className={
                  activo === 'login'
                    ? 'border-b-2 border-marca pb-1 text-tinta dark:text-tinta-osc'
                    : 'pb-1 text-tinta-2 transition-colors hover:text-tinta dark:text-tinta-2-osc dark:hover:text-tinta-osc'
                }
              >
                Login
              </Link>
              <Link
                to="/registro"
                aria-current={activo === 'registro' ? 'page' : undefined}
                className={
                  activo === 'registro'
                    ? 'border-b-2 border-marca pb-1 text-tinta dark:text-tinta-osc'
                    : 'pb-1 text-tinta-2 transition-colors hover:text-tinta dark:text-tinta-2-osc dark:hover:text-tinta-osc'
                }
              >
                SignUp
              </Link>
            </nav>
          )}

          {children}
        </div>
      </div>
    </div>
  )
}
