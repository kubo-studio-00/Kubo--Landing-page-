import type { ReactNode } from 'react'

interface FeatureCardProps {
  title: string
  description: string
  variant: string
  children: ReactNode
}

export function FeatureCard({ title, description, variant, children }: FeatureCardProps) {
  return (
    <article className={`feature-card feature-card--${variant}`}>
      <div className="feature-copy">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="feature-art" aria-hidden="true">{children}</div>
    </article>
  )
}
