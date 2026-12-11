import { useNavigate } from 'react-router-dom'
import { useCerrarSesion, useUsuario } from '../funcionalidades/auth/api'
import { BotonTema } from '../tema/BotonTema'

export function InicioEstudiante() {
  const usuario = useUsuario()
  const cerrarSesion = useCerrarSesion()
  const navigate = useNavigate()

  const salir = () => {
    cerrarSesion()
    navigate('/')
  }

  return (
    <div className="min-h-svh bg-lienzo text-tinta dark:bg-lienzo-osc dark:text-tinta-osc">
      <header className="flex items-center justify-between gap-4 border-b border-borde px-4 py-3.5 sm:px-8 dark:border-borde-osc">
        <span className="text-xl font-bold tracking-tight">Argus</span>
        <div className="flex items-center gap-2.5">
          <BotonTema />
          <button
            type="button"
            onClick={salir}
            className="rounded-[10px] border border-borde bg-superficie px-3.5 py-2 font-medium transition-colors hover:border-marca dark:border-borde-osc dark:bg-superficie-osc"
          >
            Cerrar sesión
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-20 text-center sm:py-28">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Hola, {usuario?.nombre ?? 'estudiante'} 👋
        </h1>
        <p className="mt-4 text-lg text-tinta-2 dark:text-tinta-2-osc">
          Este es tu panel. Aquí verás tus cursos y tu progreso.
        </p>
      </main>
    </div>
  )
}
