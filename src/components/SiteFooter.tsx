import { BrandMark } from './BrandMark'
import { sectionLinks } from '../config/navigation'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="marketing-shell">
        <div className="footer-main">
          <div>
            <BrandMark compact />
            <p>Kubo es una billetera educativa con dinero simulado para practicar decisiones financieras en familia.</p>
          </div>
          <nav aria-label="Navegación del pie de página">
            <ul>
              {Object.values(sectionLinks).map(({ label, href }) => (
                <li key={href}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer-meta">
          <p>© 2026 KuboStudio</p>
          <p>Proyecto educativo. No se realizan operaciones con dinero real.</p>
        </div>
      </div>
    </footer>
  )
}
