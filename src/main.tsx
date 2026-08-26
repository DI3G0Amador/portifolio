import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, createRouter } from '@tanstack/react-router'

// Importa a árvore de rotas gerada automaticamente
import { routeTree } from './routeTree.gen'
import './index.css'

// Instancia o roteador
const router = createRouter({ routeTree })

// Registra a instância do router para suporte total a tipos (Type-Safety)
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
