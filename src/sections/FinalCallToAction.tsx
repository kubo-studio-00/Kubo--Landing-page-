import { ButtonLink } from '../components/Button'
import { SectionHeading } from '../components/product/SectionHeading'
import { sectionLinks } from '../config/navigation'

export function FinalCallToAction({ register }: { register: string | null }) {
  return (
    <section className="scene product-section landing-close" aria-labelledby="landing-close-title">
      <div className="marketing-shell product-split">
        <div>
          <SectionHeading id="landing-close-title" title="Los grandes futuros empiezan con pequeños pasos.">
            Aprendé. Decidí. Crecé en familia.
          </SectionHeading>
          <div className="closing-actions">
            {register ? (
              <ButtonLink className="closing-primary" href={register}>Empezá ahora</ButtonLink>
            ) : (
              <p className="closing-unavailable"><strong>Empezá ahora</strong><span>Registro aún no disponible.</span></p>
            )}
            <ButtonLink className="closing-secondary" variant="secondary" href={sectionLinks.family.href}>Explorá la experiencia familiar</ButtonLink>
          </div>
          <p className="closing-note">Billetera educativa con dinero simulado.</p>
        </div>
        <svg className="closing-art" viewBox="0 0 420 285" aria-hidden="true" focusable="false">
          <g className="sculpture-guide" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M14 235 191 284 406 213M37 218 192 261 383 199" />
            <path d="m61 151 94-31 58 16 81-28 64 17" strokeDasharray="3 6" />
          </g>
          <g className="sculpture-side">
            <path d="M38 190 90 206v53l-52-17z" />
            <path d="M148 137 200 153v80l-52-16z" />
            <path d="M258 76 310 92v115l-52-16z" />
          </g>
          <g className="sculpture-front">
            <path d="m90 206 77-27v52l-77 28z" />
            <path d="m200 153 77-27v80l-77 27z" />
            <path d="m310 92 77-27v115l-77 27z" />
          </g>
          <g className="sculpture-top">
            <path d="m38 190 77-27 52 16-77 27z" />
            <path d="m148 137 77-27 52 16-77 27z" />
            <path d="m258 76 77-27 52 16-77 27z" />
          </g>
        </svg>
      </div>
    </section>
  )
}
