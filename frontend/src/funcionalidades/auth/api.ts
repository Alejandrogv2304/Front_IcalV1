import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { DatosLogin, DatosRegistro, Usuario } from './tipos'

/** Clave bajo la que guardamos al usuario autenticado en la caché. */
const CLAVE_USUARIO = ['usuario'] as const

/* ============================================================
   SIMULACIÓN — borra este bloque cuando exista el backend y
   usa `apiRequest` de ../../api/cliente.ts en su lugar.
   Guardamos usuarios y sesión en localStorage para poder
   probar: correo ya registrado, credenciales incorrectas, etc.
   ============================================================ */
const ALMACEN = 'argus:usuarios'
const SESION = 'argus:sesion'

type UsuarioGuardado = Usuario & { contrasena: string }

function leerUsuarios(): UsuarioGuardado[] {
  try {
    return JSON.parse(localStorage.getItem(ALMACEN) ?? '[]') as UsuarioGuardado[]
  } catch {
    return []
  }
}

function soloPublico(u: UsuarioGuardado): Usuario {
  return { id: u.id, nombre: u.nombre, correo: u.correo }
}

function leerSesion(): Usuario | null {
  try {
    const raw = localStorage.getItem(SESION)
    return raw ? (JSON.parse(raw) as Usuario) : null
  } catch {
    return null
  }
}

function guardarSesion(usuario: Usuario | null) {
  if (usuario) localStorage.setItem(SESION, JSON.stringify(usuario))
  else localStorage.removeItem(SESION)
}

const esperar = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function loginSimulado({ correo, contrasena }: DatosLogin): Promise<Usuario> {
  await esperar(600)
  const usuario = leerUsuarios().find((u) => u.correo === correo.toLowerCase())
  if (!usuario || usuario.contrasena !== contrasena) {
    throw new Error('Correo o contraseña incorrectos')
  }
  return soloPublico(usuario)
}

async function registroSimulado({
  nombre,
  correo,
  contrasena,
}: DatosRegistro): Promise<Usuario> {
  await esperar(600)
  const usuarios = leerUsuarios()
  if (usuarios.some((u) => u.correo === correo.toLowerCase())) {
    throw new Error('Este correo ya está registrado')
  }
  const nuevo: UsuarioGuardado = {
    id: crypto.randomUUID(),
    nombre,
    correo: correo.toLowerCase(),
    contrasena,
  }
  localStorage.setItem(ALMACEN, JSON.stringify([...usuarios, nuevo]))
  return soloPublico(nuevo)
}
async function recuperarSimulado({ correo }: { correo: string }): Promise<void> {
  await esperar(600)
  // No revelamos si el correo existe o no: siempre respondemos igual.
  // Cuando exista el backend, aquí se dispara el envío del enlace real.
  void correo
}
/* ====================  fin de la simulación  ==================== */

/** Usuario autenticado actual (o null). Respaldado por la caché. */
export function useUsuario(): Usuario | null {
  const { data } = useQuery({
    queryKey: CLAVE_USUARIO,
    queryFn: leerSesion,
    initialData: leerSesion, // disponible al instante: evita parpadeo en rutas protegidas
    staleTime: Infinity,
  })
  return data
}

export function useLogin() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: loginSimulado,
    onSuccess: (usuario) => {
      qc.setQueryData(CLAVE_USUARIO, usuario)
      guardarSesion(usuario)
    },
  })
}

export function useRegistro() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: registroSimulado,
    onSuccess: (usuario) => {
      qc.setQueryData(CLAVE_USUARIO, usuario)
      guardarSesion(usuario)
    },
  })
}

export function useRecuperar() {
  return useMutation({ mutationFn: recuperarSimulado })
}

export function useCerrarSesion() {
  const qc = useQueryClient()
  return () => {
    qc.setQueryData(CLAVE_USUARIO, null)
    guardarSesion(null)
  }
}
