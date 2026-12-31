import { FeatureCard } from '../components/product/FeatureCard'
import { SectionHeading } from '../components/product/SectionHeading'
import { currencies } from '../config/exchangeRates'

export function ProductBenefits() {
  return (
    <section id="beneficios" tabIndex={-1} className="scene product-section benefits-section" aria-labelledby="beneficios-title">
      <div className="marketing-shell">
        <SectionHeading id="beneficios-title" eyebrow="Descubrí Kubo" title="Mucho más que una billetera.">
          Un espacio para aprender, tomar decisiones y crecer en familia.
        </SectionHeading>
        <p className="demo-caption">Conceptos ilustrados con dinero simulado.</p>
        <div className="benefits-grid">
          <FeatureCard title="Billetera multidivisa" description="Explorá cómo se relacionan pesos, dólares y euros en una misma experiencia." variant="wallet">
            <div className="benefit-coins">
              {currencies.map((currency) => <span key={currency}><b>{currency}</b></span>)}
            </div>
          </FeatureCard>
          <FeatureCard title="Mesadas" description="Una oportunidad para practicar cómo repartir el dinero entre gastos y metas." variant="allowance">
            <div className="benefit-receipt">
              <span>Mesada de ejemplo</span>
              <div><strong>Ahorrar</strong><strong>Gastar</strong></div>
            </div>
          </FeatureCard>
          <FeatureCard title="Autonomía financiera" description="Probá decisiones cotidianas y observá sus efectos en un saldo simulado." variant="autonomy">
            <div className="benefit-steps"><i /><i /><i /><span>↗</span></div>
          </FeatureCard>
          <FeatureCard title="Control parental" description="Conocé cómo los límites y la revisión de movimientos pueden acompañar el aprendizaje." variant="guardian">
            <div className="benefit-meter"><span>Límite de ejemplo</span><i /></div>
          </FeatureCard>
          <FeatureCard title="Educación financiera" description="Familiarizate con el ahorro, las monedas y las decisiones de todos los días." variant="learn">
            <div className="benefit-words"><span>Ahorrar</span><i>→</i><span>Elegir</span></div>
          </FeatureCard>
        </div>
      </div>
    </section>
  )
}
