import { z } from 'zod'

export const esquemaLogin = z.object({
  correo: z.email('Ingresa un correo válido'),
  contrasena: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
})

export const esquemaRegistro = z
  .object({
    nombre: z.string().min(2, 'Ingresa tu nombre'),
    correo: z.email('Ingresa un correo válido'),
    contrasena: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
    confirmar: z.string(),
  })
  .refine((datos) => datos.contrasena === datos.confirmar, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmar'],
  })

export const esquemaRecuperar = z.object({
  correo: z.email('Ingresa un correo válido'),
})

export type FormularioLogin = z.infer<typeof esquemaLogin>
export type FormularioRegistro = z.infer<typeof esquemaRegistro>
export type FormularioRecuperar = z.infer<typeof esquemaRecuperar>
