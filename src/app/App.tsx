import { SiteHeader } from '../components/SiteHeader'
import { resolveAuthLinks } from '../config/navigation'
import { Hero } from '../sections/Hero'

export function App() {
  const access = resolveAuthLinks({
    VITE_LOGIN_URL: import.meta.env.VITE_LOGIN_URL,
    VITE_REGISTER_URL: import.meta.env.VITE_REGISTER_URL,
  })

  return (
    <>
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <SiteHeader {...access} />
      <main id="contenido" tabIndex={-1}>
        <Hero register={access.register} />
      </main>
    </>
  )
}
