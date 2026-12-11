import { Link, Outlet } from 'react-router-dom'
import { BotonTema } from '../tema/BotonTema'

export function LayoutPublico() {
  return (
    <div className="flex min-h-svh flex-col bg-lienzo text-tinta dark:bg-lienzo-osc dark:text-tinta-osc">
      <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-borde bg-lienzo/80 px-4 py-3.5 backdrop-blur-sm sm:px-8 dark:border-borde-osc dark:bg-lienzo-osc/80">
        <Link to="/" className="font-display text-xl font-bold tracking-tight">
          Argus
        </Link>
        <nav className="flex items-center gap-2.5">
          <BotonTema />
          <Link
            to="/login"
            className="rounded-[10px] px-3 py-2 font-medium text-tinta-2 transition-colors hover:bg-marca-suave hover:text-tinta dark:text-tinta-2-osc dark:hover:bg-marca-fuerte dark:hover:text-tinta-osc"
          >
            Entrar
          </Link>
          <Link
            to="/registro"
            className="rounded-[10px] bg-marca px-3.5 py-2 font-semibold text-white transition-colors hover:bg-marca-fuerte"
          >
            Crear cuenta
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
