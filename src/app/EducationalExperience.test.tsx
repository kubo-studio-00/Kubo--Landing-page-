import { fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { App } from './App'
import { educationalTopics } from '../config/educationalTopics'

afterEach(() => vi.unstubAllEnvs())

it('compone la narrativa completa y ubica el footer fuera de main', () => {
  render(<App />)
  const main = screen.getByRole('main')
  expect(within(main).getAllByRole('region').map((region) => region.getAttribute('aria-labelledby'))).toEqual([
    'hero-title', 'beneficios-title', 'multidivisa-title', 'familias-title', 'control-parental-title',
    'aprender-title', 'como-funciona-title', 'landing-close-title',
  ])
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  expect(main).not.toContainElement(screen.getByRole('contentinfo'))
  expect(screen.getByRole('contentinfo')).toHaveTextContent('© 2026 KuboStudio')
  expect(screen.getByRole('contentinfo')).toHaveTextContent('No se realizan operaciones con dinero real.')
})

it('actualiza los tres temas y anuncia una sola conversación', () => {
  render(<App />)
  const education = within(screen.getByRole('region', { name: 'Las grandes decisiones empiezan con pequeñas preguntas.' }))
  const conversation = education.getByRole('status')
  expect(conversation).toHaveAttribute('aria-atomic', 'true')
  expect(education.getByRole('radio', { name: 'Ahorro' })).toBeChecked()
  for (const { label, question, answer } of educationalTopics) {
    fireEvent.click(education.getByRole('radio', { name: label }))
    expect(education.getAllByRole('radio', { checked: true })).toHaveLength(1)
    expect(education.getByRole('radio', { name: label })).toBeChecked()
    expect(conversation).toHaveTextContent(question)
    expect(conversation).toHaveTextContent(answer)
  }
  expect(education.queryByRole('textbox')).not.toBeInTheDocument()
  expect(education.getByText('Conversación ilustrativa. No es una consulta a una IA en tiempo real.')).toBeVisible()
})

it('lista solo destinos internos existentes en el footer', () => {
  render(<App />)
  const footer = within(screen.getByRole('navigation', { name: 'Navegación del pie de página' }))
  expect(footer.getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([
    '#beneficios', '#multidivisa', '#familias', '#control-parental', '#aprender', '#como-funciona',
  ])
  for (const link of footer.getAllByRole('link')) {
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).not.toBeNull()
  }
})

it.each(['', 'javascript:void(0)', '/registro'])('explica el estado de registro en las nuevas secciones (%s)', (url) => {
  vi.stubEnv('VITE_REGISTER_URL', url)
  render(<App />)
  const steps = within(screen.getByRole('region', { name: 'Empezar es más simple de lo que pensás.' }))
  const closing = within(screen.getByRole('region', { name: 'Los grandes futuros empiezan con pequeños pasos.' }))
  expect(steps.getAllByRole('listitem')).toHaveLength(3)
  expect(steps.getByText('Registro aún no disponible.')).toBeVisible()
  expect(closing.getByText('Registro aún no disponible.')).toBeVisible()
  expect(closing.queryByRole('link', { name: 'Empezá ahora' })).not.toBeInTheDocument()
  expect(closing.getByRole('link', { name: 'Explorá la experiencia familiar' })).toHaveAttribute('href', '#familias')
  expect(closing.getByText('Billetera educativa con dinero simulado.')).toBeVisible()
})

it('usa el registro configurado en el CTA final', () => {
  vi.stubEnv('VITE_REGISTER_URL', 'https://example.org/registro')
  render(<App />)
  const closing = within(screen.getByRole('region', { name: 'Los grandes futuros empiezan con pequeños pasos.' }))
  expect(closing.getByRole('link', { name: 'Empezá ahora' })).toHaveAttribute('href', 'https://example.org/registro')
  expect(screen.queryByText('Registro aún no disponible.')).not.toBeInTheDocument()
})
