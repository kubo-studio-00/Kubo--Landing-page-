import { ButtonLink } from '../components/Button'

export function Hero({ register }: { register: string | null }) {
  return (
    <section className="hero marketing-shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-eyebrow">
          <span aria-hidden="true" />
          Una nueva forma de crecer
        </p>
        <h1 id="hero-title" className="hero-title">
          El futuro <span>empieza con vos.</span>
        </h1>
        <p className="hero-description">
          Aprendé a administrar tu dinero, tomá tus primeras decisiones y crecé con la confianza de hacerlo en familia.
        </p>
        <div className="hero-actions">
          {register ? (
            <ButtonLink className="hero-cta" href={register}>Empezá ahora <span aria-hidden="true">↗</span></ButtonLink>
          ) : (
            <p className="hero-unavailable"><strong>Empezá ahora</strong><span>Registro aún no disponible</span></p>
          )}
          <details className="hero-disclosure">
            <summary>Conocé Kubo <span aria-hidden="true" /></summary>
            <p>Kubo es un espacio para que estudiantes practiquen cómo administrar dinero simulado con el acompañamiento de sus familias y tutores.</p>
          </details>
        </div>
        <p className="hero-note">
          <span aria-hidden="true">i</span>
          Billetera educativa con dinero simulado.
        </p>
      </div>

      <figure className="hero-art">
        <div className="art-study" aria-hidden="true">
          <span className="art-frame" />
          <span className="art-orbit" />
          <span className="art-orbit art-orbit-inner" />
          <span className="art-module art-module-back" />
          <span className="art-module art-module-middle" />
          <span className="art-module art-module-front" />
          <span className="art-point" />
        </div>
        <figcaption>Visual provisional del hero</figcaption>
      </figure>
    </section>
  )
}
