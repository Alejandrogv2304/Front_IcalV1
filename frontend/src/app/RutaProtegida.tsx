import { Navigate, Outlet } from 'react-router-dom'
import { useUsuario } from '../funcionalidades/auth/api'

/** Deja pasar solo si hay sesión; si no, manda al login. */
export function RutaProtegida() {
  const usuario = useUsuario()
  if (!usuario) return <Navigate to="/login" replace />
  return <Outlet />
}
