import { FamilyProfileSwitcher } from '../components/product/FamilyProfileSwitcher'
import { SectionHeading } from '../components/product/SectionHeading'

export function FamilyExperience() {
  return (
    <section id="familias" tabIndex={-1} className="scene product-section family-section" aria-labelledby="familias-title">
      <div className="marketing-shell">
        <SectionHeading id="familias-title" eyebrow="Crecer juntos" title="Dos perspectivas. Un mismo futuro.">
          Explorá cómo una misma experiencia puede verse desde el lugar del estudiante o de quien lo acompaña.
        </SectionHeading>
        <FamilyProfileSwitcher />
      </div>
    </section>
  )
}
