import { useState } from 'react'
import { Button, ButtonLink } from '../components/Button'

const palette = [
  ['Papel', 'bg-paper'],
  ['Fondo', 'bg-canvas'],
  ['Tinta', 'bg-ink'],
  ['Texto secundario', 'bg-muted'],
  ['Borde', 'bg-line'],
  ['Suave', 'bg-soft'],
  ['Acento', 'bg-accent'],
  ['Acción', 'bg-accent-fill'],
  ['Acción hover', 'bg-accent-fill-hover'],
  ['Lima', 'bg-lime'],
] as const

export function FoundationPreview() {
  const [count, setCount] = useState(0)

  return (
    <div className="space-y-8 py-10 sm:py-14">
      <div className="max-w-prose space-y-2">
        <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          Fundamentos de Kubo
        </h1>
        <p className="text-muted">Pantalla técnica provisional del sistema de diseño.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <section aria-labelledby="typography" className="space-y-4 rounded-panel border border-line bg-paper p-5 sm:p-6">
          <h2 id="typography" className="font-display text-xl font-extrabold">Tipografía</h2>
          <div>
            <p className="text-sm text-muted">Manrope · títulos</p>
            <p className="font-display text-2xl font-extrabold tracking-tight">El futuro se construye.</p>
          </div>
          <div>
            <p className="text-sm text-muted">DM Sans · texto</p>
            <p>Una billetera educativa y simulada para estudiantes y familias.</p>
          </div>
        </section>

        <section aria-labelledby="components" className="space-y-4 rounded-panel border border-line bg-paper p-5 sm:p-6">
          <h2 id="components" className="font-display text-xl font-extrabold">Componentes</h2>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => setCount((previous) => previous + 1)}>Probar botón</Button>
            <ButtonLink href="#palette" variant="secondary">Ver paleta</ButtonLink>
            <Button disabled>Deshabilitado</Button>
          </div>
          <p role="status" className="text-sm text-muted">Activaciones de prueba: {count}</p>
        </section>
      </div>

      <section aria-labelledby="palette" className="space-y-4 rounded-panel border border-line bg-paper p-5 sm:p-6">
        <h2 id="palette" className="font-display text-xl font-extrabold">Paleta semántica</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-5">
          {palette.map(([name, colorClass]) => (
            <li key={name} className="space-y-1.5 text-sm">
              <div aria-hidden="true" className={`h-12 rounded-control border border-line ${colorClass}`} />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
