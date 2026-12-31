import { SectionHeading } from '../components/product/SectionHeading'

const steps = [
  { title: 'Creá tu cuenta.', description: 'Registrate como tutor.' },
  { title: 'Conectá a tu familia.', description: 'Vinculá una cuenta de estudiante.' },
  { title: 'Aprendan juntos.', description: 'Exploren y practiquen con dinero simulado.' },
]

export function HowItWorks({ registrationAvailable }: { registrationAvailable: boolean }) {
  return (
    <section id="como-funciona" tabIndex={-1} className="scene product-section steps-section" aria-labelledby="como-funciona-title">
      <div className="marketing-shell">
        <SectionHeading id="como-funciona-title" eyebrow="Tu futuro empieza acá" title="Empezar es más simple de lo que pensás." />
        <ol className="landing-steps" role="list">
          {steps.map(({ title, description }, index) => (
            <li className="landing-step" key={title}>
              <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              {index === 0 && !registrationAvailable && <p className="step-availability">Registro aún no disponible.</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
