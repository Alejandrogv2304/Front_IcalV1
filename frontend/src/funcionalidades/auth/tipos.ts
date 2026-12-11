/** Usuario tal como lo devuelve el backend (sin datos sensibles). */
export type Usuario = {
  id: string
  nombre: string
  correo: string
}

/** Lo que enviamos al iniciar sesión. */
export type DatosLogin = {
  correo: string
  contrasena: string
}

/** Lo que enviamos al registrarnos. */
export type DatosRegistro = {
  nombre: string
  correo: string
  contrasena: string
}
