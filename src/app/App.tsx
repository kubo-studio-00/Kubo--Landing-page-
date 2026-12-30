import { BrandMark } from '../components/BrandMark'
import { ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { resolveAuthLinks } from '../config/navigation'
import { FoundationPreview } from '../sections/FoundationPreview'

export function App() {
  const { login, register } = resolveAuthLinks({
    VITE_LOGIN_URL: import.meta.env.VITE_LOGIN_URL,
    VITE_REGISTER_URL: import.meta.env.VITE_REGISTER_URL,
  })

  return (
    <>
      <header className="border-b border-line bg-paper">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-5">
            <BrandMark />
            <nav aria-label="Acceso a Kubo">
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                <li>{login ? <ButtonLink href={login} variant="secondary">Iniciar sesión</ButtonLink> : 'Inicio de sesión aún no disponible'}</li>
                <li>{register ? <ButtonLink href={register}>Registrarme</ButtonLink> : 'Registro aún no disponible'}</li>
              </ul>
            </nav>
          </div>
        </Container>
      </header>
      <main>
        <Container>
          <FoundationPreview />
        </Container>
      </main>
    </>
  )
}
