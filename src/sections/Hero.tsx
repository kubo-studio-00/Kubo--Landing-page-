import { ButtonLink } from '../components/Button'

export function Hero({ register }: { register: string | null }) {
  return (
    <section className="scene hero-band" aria-labelledby="hero-title">
      <div className="hero marketing-shell">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span aria-hidden="true" />
            Tu primera billetera educativa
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
            <ButtonLink className="hero-cta" variant="secondary" href="#beneficios">
              Conocé Kubo <span aria-hidden="true">↓</span>
            </ButtonLink>
          </div>
          <p className="hero-note">
            <span aria-hidden="true">i</span>
            Billetera educativa con dinero simulado.
          </p>
        </div>

        <figure className="hero-art">
          <div className="hero-illustration">
            <img
              src="/assets/kubo/hero/art-001-768.webp"
              srcSet="/assets/kubo/hero/art-001-480.webp 480w, /assets/kubo/hero/art-001-768.webp 768w, /assets/kubo/hero/art-001-1254.webp 1254w"
              sizes="(max-width: 53.99rem) min(100vw, 42rem), (max-height: 46rem) min(46vw, 70svh), min(51vw, 45rem)"
              width={1254}
              height={1254}
              {...{ fetchpriority: 'high' }}
              alt="El personaje Kubo presenta con la mano abierta un teléfono con una billetera multidivisa simulada."
            />
            <div className="hero-screen-label" aria-hidden="true">DEMO</div>
            <div className="hero-screen-shortcuts" aria-hidden="true">
              <span>Divisas</span><span>Movimientos</span><span>Kubo IA</span>
            </div>
            <div className="hero-screen-family" aria-hidden="true">Acompañamiento en familia</div>
          </div>
          <figcaption className="sr-only">Vista ilustrativa de la billetera</figcaption>
        </figure>
      </div>
    </section>
  )
}
