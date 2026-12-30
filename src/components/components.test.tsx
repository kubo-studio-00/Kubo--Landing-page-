import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { BrandMark } from './BrandMark'
import { Button } from './Button'
import { Container } from './Container'

it.each([false, true])('muestra la marca con isotipo decorativo (compacto: %s)', (compact) => {
  const { container } = render(<BrandMark compact={compact} />)
  expect(screen.getByText('kubo')).toHaveTextContent('kubo.')
  expect(screen.queryByRole('img')).not.toBeInTheDocument()
  expect(container.querySelector('img')).toHaveAttribute('src', '/kubo.svg')
  expect(container.querySelector('img')).toHaveAttribute('width', compact ? '32' : '40')
})

it('usa un botón nativo que no envía formularios por defecto', () => {
  const onClick = vi.fn()
  render(<Button onClick={onClick}>Probar</Button>)
  const button = screen.getByRole('button', { name: 'Probar' })
  expect(button).toHaveAttribute('type', 'button')
  fireEvent.click(button)
  expect(onClick).toHaveBeenCalledOnce()
})

it('impide la interacción con el botón deshabilitado', () => {
  const onClick = vi.fn()
  render(<Button disabled onClick={onClick}>Deshabilitado</Button>)
  const button = screen.getByRole('button', { name: 'Deshabilitado' })
  expect(button).toBeDisabled()
  fireEvent.click(button)
  expect(onClick).not.toHaveBeenCalled()
})

it('contiene su contenido con ancho máximo y márgenes responsivos', () => {
  render(<Container><p>Contenido</p></Container>)
  expect(screen.getByText('Contenido').parentElement).toHaveClass('max-w-content', 'px-gutter', 'sm:px-gutter-wide')
})
