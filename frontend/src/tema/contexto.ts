import { createContext, useContext } from 'react'

export type Tema = 'claro' | 'oscuro'

export type ContextoTema = {
  tema: Tema
  alternar: () => void
}

export const TemaContext = createContext<ContextoTema | null>(null)

export function useTema() {
  const ctx = useContext(TemaContext)
  if (!ctx) throw new Error('useTema debe usarse dentro de <TemaProvider>')
  return ctx
}
