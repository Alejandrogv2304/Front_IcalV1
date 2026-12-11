import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { TemaContext } from './contexto'
import type { Tema } from './contexto'

const CLAVE = 'argus:tema'

function temaInicial(): Tema {
  const guardado = localStorage.getItem(CLAVE)
  if (guardado === 'claro' || guardado === 'oscuro') return guardado
  const prefiereOscuro = window.matchMedia('(prefers-color-scheme: dark)').matches
  return prefiereOscuro ? 'oscuro' : 'claro'
}

export function TemaProvider({ children }: { children: ReactNode }) {
  const [tema, setTema] = useState<Tema>(temaInicial)

  useEffect(() => {
    document.documentElement.setAttribute('data-tema', tema)
    localStorage.setItem(CLAVE, tema)
  }, [tema])

  const alternar = () => setTema((t) => (t === 'claro' ? 'oscuro' : 'claro'))

  return (
    <TemaContext.Provider value={{ tema, alternar }}>
      {children}
    </TemaContext.Provider>
  )
}
