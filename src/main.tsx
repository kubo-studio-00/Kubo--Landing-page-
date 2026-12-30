import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app/App'
import './styles/index.css'

const Foundation = import.meta.env.DEV && new URLSearchParams(location.search).has('fundamentos')
  ? lazy(() => import('./app/FoundationPage'))
  : null

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {Foundation ? (
      <Suspense fallback={<p role="status">Cargando fundamentos…</p>}>
        <Foundation />
      </Suspense>
    ) : <App />}
  </StrictMode>,
)
