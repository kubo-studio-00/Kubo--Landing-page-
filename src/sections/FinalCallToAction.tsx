import { ButtonLink } from '../components/Button'
import { SectionHeading } from '../components/product/SectionHeading'
import { sectionLinks } from '../config/navigation'

export function FinalCallToAction({ register }: { register: string | null }) {
  return (
    <section className="product-section landing-close" aria-labelledby="landing-close-title">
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
        <div className="closing-art" aria-hidden="true">
          <span /><span /><span />
        </div>
      </div>
    </section>
  )
}
