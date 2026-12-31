import { EducationalAssistantDemo } from '../components/education/EducationalAssistantDemo'
import { SectionHeading } from '../components/product/SectionHeading'

export function EducationalExperience() {
  return (
    <section id="aprender" tabIndex={-1} className="scene product-section education-section" aria-labelledby="aprender-title">
      <div className="marketing-shell product-split">
        <div>
          <SectionHeading id="aprender-title" eyebrow="Aprender es crecer" title="Las grandes decisiones empiezan con pequeñas preguntas.">
            Una nueva forma de entender el dinero, resolver dudas y aprender a tomar decisiones.
          </SectionHeading>
          <div className="education-art" aria-hidden="true">
            <span className="education-orbit" />
            <span className="education-module education-module--back" />
            <span className="education-module education-module--front">
              <span className="education-visor"><i /><i /></span>
            </span>
            <span className="education-spark" />
          </div>
        </div>
        <EducationalAssistantDemo />
      </div>
    </section>
  )
}
