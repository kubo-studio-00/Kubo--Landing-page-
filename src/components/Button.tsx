import type { ComponentPropsWithoutRef } from 'react'

type Variant = 'primary' | 'secondary'
type ButtonProps = ComponentPropsWithoutRef<'button'> & { variant?: Variant }
type ButtonLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href'> & {
  href: string
  variant?: Variant
}

export function Button({ variant = 'primary', type = 'button', className = '', ...props }: ButtonProps) {
  return <button {...props} type={type} className={`button button--${variant} ${className}`} />
}

export function ButtonLink({ variant = 'primary', className = '', ...props }: ButtonLinkProps) {
  return <a {...props} className={`button button--${variant} ${className}`} />
}
