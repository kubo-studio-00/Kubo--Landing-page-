import { fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { App } from './App'
import FoundationPage from './FoundationPage'

beforeEach(() => {
  vi.stubEnv('VITE_LOGIN_URL', '')
  vi.stubEnv('VITE_REGISTER_URL', '')
})

afterEach(() => vi.unstubAllEnvs())

it('conserva el renderizado y los controles de la muestra interna', () => {
  render(<FoundationPage />)
  expect(screen.getByText('kubo')).toHaveTextContent('kubo.')
  expect(screen.getByRole('heading', { level: 1, name: 'Fundamentos de Kubo' })).toBeVisible()
  expect(screen.getByText(/pantalla técnica provisional/i)).toBeVisible()
  expect(screen.getByRole('link', { name: 'Ver paleta' })).toHaveAttribute('href', '#palette')
  expect(screen.getByRole('heading', { name: 'Paleta semántica' })).toHaveAttribute('id', 'palette')

  fireEvent.click(screen.getByRole('button', { name: 'Probar botón' }))
  expect(screen.getByRole('status')).toHaveTextContent('Activaciones de prueba: 1')
})

it('muestra el hero en main con un solo H1, aclaración y salto al contenido', () => {
  render(<App />)
  const main = screen.getByRole('main')
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  expect(within(main).getByRole('heading', { name: 'El futuro empieza con vos.' })).toBeVisible()
  expect(within(main).getByText('Tu primera billetera educativa')).toBeVisible()
  expect(within(main).getAllByText('Billetera educativa con dinero simulado.')).toHaveLength(2)
  expect(within(main).getByText('Vista ilustrativa de la billetera')).toBeVisible()
  const artwork = within(main).getByRole('img', { name: /kubo presenta con la mano abierta/i })
  expect(artwork).toHaveAttribute('width', '1254')
  expect(artwork).toHaveAttribute('height', '1254')
  expect(artwork).toHaveAttribute('fetchpriority', 'high')
  expect(artwork).not.toHaveAttribute('loading', 'lazy')
  expect(screen.getByRole('link', { name: 'Ir al contenido' })).toHaveAttribute('href', '#contenido')
  expect(main).toHaveAttribute('id', 'contenido')
  expect(screen.queryByText('Fundamentos de Kubo')).not.toBeInTheDocument()
})

it('enlaza las cuatro secciones de navegación y explica los accesos ausentes', () => {
  render(<App />)
  const nav = within(screen.getByRole('navigation', { name: 'Navegación principal' }))
  expect(nav.getByRole('link', { name: 'Cómo funciona' })).toHaveAttribute('href', '#como-funciona')
  expect(nav.getByRole('link', { name: 'Aprender' })).toHaveAttribute('href', '#aprender')
  expect(nav.getAllByText('No disponible')).toHaveLength(2)
  expect(nav.getByRole('link', { name: 'Beneficios' })).toHaveAttribute('href', '#beneficios')
  expect(nav.getByRole('link', { name: 'Para familias' })).toHaveAttribute('href', '#familias')
  expect(nav.getAllByRole('link')).toHaveLength(4)
  expect(nav.queryByRole('button')).not.toBeInTheDocument()
  expect(screen.getByText('Registro aún no disponible')).toBeVisible()
  for (const link of document.querySelectorAll('a[href^="#"]')) {
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).not.toBeNull()
  }
})

it('configura cada enlace independientemente y descarta destinos inválidos', () => {
  vi.stubEnv('VITE_LOGIN_URL', 'https://example.com/')
  vi.stubEnv('VITE_REGISTER_URL', 'javascript:void(0)')
  render(<App />)
  const nav = within(screen.getByRole('navigation', { name: 'Navegación principal' }))
  expect(nav.getByRole('link', { name: 'Iniciar sesión' })).toHaveAttribute('href', 'https://example.com/')
  expect(nav.getAllByRole('link')).toHaveLength(5)
  expect(screen.getByText('Registro aún no disponible')).toBeVisible()
})

it('comparte el destino configurado entre el hero y la navegación', () => {
  vi.stubEnv('VITE_REGISTER_URL', 'https://example.org/')
  render(<App />)
  const actions = screen.getAllByRole('link', { name: 'Empezá ahora' })
  expect(actions).toHaveLength(3)
  for (const action of actions) expect(action).toHaveAttribute('href', 'https://example.org/')
  expect(screen.queryByText('Registro aún no disponible')).not.toBeInTheDocument()
})

it('enlaza Conocé Kubo con la sección de beneficios', () => {
  render(<App />)
  expect(screen.getByRole('link', { name: 'Conocé Kubo' })).toHaveAttribute('href', '#beneficios')
  expect(screen.getByRole('region', { name: 'Mucho más que una billetera.' })).toHaveAttribute('id', 'beneficios')
})

it('abre y cierra el menú, y Escape devuelve el foco al activador', () => {
  vi.stubEnv('VITE_LOGIN_URL', 'https://example.com/')
  render(<App />)
  const menu = screen.getByRole('button', { name: 'Menú' })
  const nav = screen.getByRole('navigation', { name: 'Navegación principal' })
  expect(menu).toHaveAttribute('aria-controls', nav.id)
  expect(menu).toHaveAttribute('aria-expanded', 'false')
  fireEvent.click(menu)
  expect(menu).toHaveAccessibleName('Cerrar menú')
  expect(menu).toHaveAttribute('aria-expanded', 'true')
  expect(nav).toHaveAttribute('data-open', 'true')

  const login = within(nav).getByRole('link', { name: 'Iniciar sesión' })
  login.focus()
  fireEvent.keyDown(login, { key: 'Escape' })
  expect(menu).toHaveFocus()
  expect(menu).toHaveAttribute('aria-expanded', 'false')

  fireEvent.click(menu)
  fireEvent.click(menu)
  expect(menu).toHaveAttribute('aria-expanded', 'false')

  fireEvent.click(menu)
  fireEvent.click(within(nav).getByRole('link', { name: 'Aprender' }))
  expect(menu).toHaveAttribute('aria-expanded', 'false')
  expect(screen.getByRole('region', { name: 'Las grandes decisiones empiezan con pequeñas preguntas.' })).toHaveFocus()
})
