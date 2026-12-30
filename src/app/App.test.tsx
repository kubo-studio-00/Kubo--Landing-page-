import { fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from './App'

beforeEach(() => {
  vi.stubEnv('VITE_LOGIN_URL', '')
  vi.stubEnv('VITE_REGISTER_URL', '')
})

afterEach(() => vi.unstubAllEnvs())

describe('Pantalla técnica', () => {
  it('renderiza la marca, la vista provisional y la paleta', () => {
    render(<App />)
    expect(screen.getByText('kubo')).toHaveTextContent('kubo.')
    expect(screen.getByRole('heading', { level: 1, name: 'Fundamentos de Kubo' })).toBeVisible()
    expect(screen.getByText(/pantalla técnica provisional/i)).toBeVisible()
    expect(screen.getByRole('link', { name: 'Ver paleta' })).toHaveAttribute('href', '#palette')
    expect(screen.getByRole('heading', { name: 'Paleta semántica' })).toHaveAttribute('id', 'palette')

    fireEvent.click(screen.getByRole('button', { name: 'Probar botón' }))
    expect(screen.getByRole('status')).toHaveTextContent('Activaciones de prueba: 1')
  })

  it('muestra ambos avisos sin enlaces ni botones de acceso cuando falta configuración', () => {
    render(<App />)
    const nav = within(screen.getByRole('navigation', { name: 'Acceso a Kubo' }))
    expect(nav.getByText('Inicio de sesión aún no disponible')).toBeVisible()
    expect(nav.getByText('Registro aún no disponible')).toBeVisible()
    expect(nav.queryByRole('link')).not.toBeInTheDocument()
    expect(nav.queryByRole('button')).not.toBeInTheDocument()
  })

  it('publica cada enlace válido independientemente del otro', () => {
    vi.stubEnv('VITE_LOGIN_URL', 'https://example.com/')
    vi.stubEnv('VITE_REGISTER_URL', 'javascript:void(0)')
    render(<App />)
    const nav = within(screen.getByRole('navigation'))
    expect(nav.getByRole('link', { name: 'Iniciar sesión' })).toHaveAttribute('href', 'https://example.com/')
    expect(nav.getByText('Registro aún no disponible')).toBeVisible()
    expect(nav.getAllByRole('link')).toHaveLength(1)
  })
})
