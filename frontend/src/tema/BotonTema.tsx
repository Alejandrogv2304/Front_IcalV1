import { useTema } from './contexto'

export function BotonTema() {
  const { tema, alternar } = useTema()
  const esOscuro = tema === 'oscuro'

  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={esOscuro ? 'Activar modo claro' : 'Activar modo oscuro'}
      title={esOscuro ? 'Modo claro' : 'Modo oscuro'}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-borde bg-superficie text-lg transition-colors hover:border-marca dark:border-borde-osc dark:bg-superficie-osc"
    >
      {esOscuro ? '☀️' : '🌙'}
    </button>
  )
}
