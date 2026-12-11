/**
 * Cliente HTTP base. Único punto que conoce la URL del backend.
 *
 * Aún NO se usa: mientras no exista el backend de auth, `auth/api.ts`
 * simula las respuestas. Cuando el backend esté listo, reemplaza las
 * funciones *Simulado de ese archivo por llamadas a `apiRequest`.
 */
const BASE = import.meta.env.VITE_API_URL ?? '/api'

export async function apiRequest<T>(
  ruta: string,
  opciones?: RequestInit,
): Promise<T> {
  const respuesta = await fetch(`${BASE}${ruta}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opciones,
  })

  if (!respuesta.ok) {
    const cuerpo = (await respuesta.json().catch(() => null)) as {
      mensaje?: string
    } | null
    throw new Error(cuerpo?.mensaje ?? 'Ocurrió un error inesperado')
  }

  return respuesta.json() as Promise<T>
}
