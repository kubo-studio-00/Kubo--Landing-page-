import type { ReactNode } from 'react'

interface SectionHeadingProps {
  id: string
  eyebrow?: string
  title: string
  children?: ReactNode
}

export function SectionHeading({ id, eyebrow, title, children }: SectionHeadingProps) {
  return (
    <div className="product-heading">
      {eyebrow && <p className="product-eyebrow">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {children && <p className="product-lede">{children}</p>}
    </div>
  )
}
