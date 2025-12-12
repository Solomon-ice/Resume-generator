import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App  from './App'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { Login } from '@/pages/Login'
import { CreateAccount } from '@/pages/CreateAccount'

const router = createBrowserRouter([
  {'path': '/', element: <App /> },
  {'path': '/Login.tsx', element: <Login /> },
  {'path': '/CreateAccount.tsx', element: <CreateAccount /> },
]);


createRoot(document.getElementById('root')!).render(
  <StrictMode>
 <RouterProvider router={router} />
  </StrictMode>,
)
