import { createBrowserRouter } from 'react-router-dom'
import { LoginPagina } from '../funcionalidades/auth/paginas/LoginPagina'
import { RecuperarPagina } from '../funcionalidades/auth/paginas/RecuperarPagina'
import { RegistroPagina } from '../funcionalidades/auth/paginas/RegistroPagina'
import { InicioEstudiante } from '../paginas/InicioEstudiante'
import { InicioPublico } from '../paginas/InicioPublico'
import { LayoutPublico } from './LayoutPublico'
import { RutaProtegida } from './RutaProtegida'

export const router = createBrowserRouter([
  {
    element: <LayoutPublico />,
    children: [
      { path: '/', element: <InicioPublico /> },
      { path: '/login', element: <LoginPagina /> },
      { path: '/registro', element: <RegistroPagina /> },
      { path: '/recuperar', element: <RecuperarPagina /> },
    ],
  },
  {
    element: <RutaProtegida />,
    children: [{ path: '/estudiante', element: <InicioEstudiante /> }],
  },
])
