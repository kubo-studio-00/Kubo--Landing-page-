import { useRef, useState } from 'react'
import { BrandMark } from './BrandMark'
import { ButtonLink } from './Button'
import type { AuthLinks } from '../config/navigation'
import { sectionLinks } from '../config/navigation'

const sections = [sectionLinks.benefits, sectionLinks.family, sectionLinks.steps, sectionLinks.learn]

export function SiteHeader({ login, register }: AuthLinks) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  return (
    <header
      className="site-header"
      onBlur={(event) => {
        if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false)
        }
      }}
      onKeyDown={(event) => {
        const menuButton = toggle.current
        if (event.key === 'Escape' && open && menuButton && getComputedStyle(menuButton).display !== 'none') {
          event.preventDefault()
          menuButton.focus()
          setOpen(false)
        }
      }}
    >
      <div className="marketing-shell header-layout">
        <BrandMark />
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen(!open)}
        >
          <span>{open ? 'Cerrar menú' : 'Menú'}</span>
          <span className="menu-icon" aria-hidden="true" />
        </button>
        <nav id="site-navigation" aria-label="Navegación principal" className="site-navigation" data-open={open}>
          <ul className="section-links">
            {sections.map(({ label, href }) => (
              <li key={label}>
                <a href={href} onClick={(event) => {
                  if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                    document.getElementById(href.slice(1))?.focus({ preventScroll: true })
                    setOpen(false)
                  }
                }}>{label}</a>
              </li>
            ))}
          </ul>
          <ul className="access-links">
            <li>
              {login ? (
                <a className="login-link" href={login}>Iniciar sesión</a>
              ) : (
                <p className="pending-access">Iniciar sesión <span>No disponible</span></p>
              )}
            </li>
            <li>
              {register ? (
                <ButtonLink href={register}>Empezá ahora</ButtonLink>
              ) : (
                <p className="pending-access">Empezá ahora <span>No disponible</span></p>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
