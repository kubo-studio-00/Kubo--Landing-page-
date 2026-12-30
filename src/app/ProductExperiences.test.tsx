import { fireEvent, render, screen, within } from '@testing-library/react'
import { expect, it } from 'vitest'
import { App } from './App'

it('renderiza las cuatro secciones en orden y con encabezados identificables', () => {
  render(<App />)
  const main = screen.getByRole('main')
  expect(within(main).getAllByRole('heading', { level: 2 }).slice(0, 4).map((heading) => heading.textContent)).toEqual([
    'Mucho más que una billetera.',
    'Tres monedas. Más posibilidades.',
    'Dos perspectivas. Un mismo futuro.',
    'Crecer también es aprender a decidir.',
  ])
  expect(within(main).getByRole('region', { name: 'Crecer también es aprender a decidir.' })).toHaveTextContent('Datos ficticios')
  expect(screen.getByRole('progressbar', { name: 'Límite diario' })).toHaveAttribute('max', '5000')
  expect(screen.getByRole('progressbar', { name: 'Límite semanal' })).toHaveAttribute('max', '18000')
})

it('recalcula al editar el importe y al cambiar o intercambiar monedas', () => {
  render(<App />)
  const group = within(screen.getByRole('group', { name: 'Conversor de monedas simulado' }))
  const amount = group.getByRole('textbox', { name: 'Importe' })
  const from = group.getByRole('combobox', { name: 'Moneda de origen' })
  const to = group.getByRole('combobox', { name: 'Moneda de destino' })
  const output = group.getByRole('status', { name: 'Equivalencia simulada' })
  expect(output).toHaveTextContent('USD 10,00')
  fireEvent.change(amount, { target: { value: '11,00' } })
  fireEvent.change(from, { target: { value: 'USD' } })
  fireEvent.change(to, { target: { value: 'EUR' } })
  expect(output).toHaveTextContent('EUR 10,00')
  fireEvent.click(group.getByRole('button', { name: 'Intercambiar monedas' }))
  expect(from).toHaveValue('EUR')
  expect(to).toHaveValue('USD')
  expect(amount).toHaveValue('11,00')
  expect(output).toHaveTextContent('USD 12,10')
  expect(group.getByText(/tasas ficticias.*no permite realizar operaciones/i)).toBeVisible()
})

it.each(['', '-2', 'tres', '1000000,01'])('informa un importe inválido (%s) y elimina la equivalencia anterior', (value) => {
  render(<App />)
  const amount = screen.getByRole('textbox', { name: 'Importe' })
  fireEvent.change(amount, { target: { value } })
  expect(amount).toBeInvalid()
  expect(amount).toHaveAccessibleDescription(/ingresá|máximo|usá/i)
  expect(screen.getByRole('status', { name: 'Equivalencia simulada' })).toHaveTextContent('—')
  fireEvent.change(amount, { target: { value: '1000000' } })
  expect(amount).toBeValid()
})

it('alterna las perspectivas, el estado seleccionado y los datos ilustrados', () => {
  render(<App />)
  const family = within(screen.getByRole('region', { name: 'Dos perspectivas. Un mismo futuro.' }))
  const student = family.getByRole('radio', { name: 'Soy estudiante' })
  const guardian = family.getByRole('radio', { name: 'Soy tutor' })
  expect(student).toBeChecked()
  expect(family.getByText('Saldo simulado')).toBeVisible()
  expect(family.getByText('Mesada recibida')).toBeVisible()
  expect(family.getByRole('list', { name: 'Monedas de ejemplo' })).toHaveTextContent('ARSUSDEUR')

  fireEvent.click(guardian)
  expect(guardian).toBeChecked()
  expect(student).not.toBeChecked()
  expect(family.getByText('Estudiante vinculado')).toBeVisible()
  expect(family.getByText('Sofi')).toBeVisible()
  expect(family.getByText('Límite semanal')).toBeVisible()
  expect(family.getByText('Último movimiento')).toBeVisible()
  expect(family.queryByText('Saldo simulado')).not.toBeInTheDocument()
  expect(family.getByText('Vista ilustrativa · Tutor')).toBeVisible()
})
