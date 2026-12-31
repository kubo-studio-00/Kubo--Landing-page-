import { ParentalControlPreview } from '../components/product/ParentalControlPreview'
import { SectionHeading } from '../components/product/SectionHeading'

export function ParentalControl() {
  return (
    <section id="control-parental" tabIndex={-1} className="scene product-section parental-section" aria-labelledby="control-parental-title">
      <div className="marketing-shell product-split">
        <div>
          <SectionHeading id="control-parental-title" eyebrow="Libertad con tranquilidad" title="Crecer también es aprender a decidir.">
            Los acuerdos en familia ayudan a practicar la autonomía de a poco.
          </SectionHeading>
          <ul className="parental-topics">
            <li><strong>Límites diarios y semanales</strong><span>Para conversar cuánto y cuándo gastar.</span></li>
            <li><strong>Seguimiento de movimientos</strong><span>Para entender qué decisiones se tomaron.</span></li>
            <li><strong>Revisión de operaciones</strong><span>Para acompañar decisiones que requieren aprobación.</span></li>
          </ul>
        </div>
        <ParentalControlPreview />
      </div>
    </section>
  )
}
