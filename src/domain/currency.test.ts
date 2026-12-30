import { describe, expect, it } from 'vitest'
import { convertCurrency, formatCurrency, parseDemoAmount } from './currency'
import type { Currency } from '../config/exchangeRates'

describe('conversión simulada', () => {
  it.each([
    ['ARS', 'USD', 1200, 1],
    ['USD', 'ARS', 1, 1200],
    ['ARS', 'EUR', 1320, 1],
    ['EUR', 'ARS', 1, 1320],
    ['EUR', 'USD', 1, 1.1],
    ['USD', 'EUR', 1.1, 1],
    ['EUR', 'EUR', 11.25, 11.25],
  ] satisfies [Currency, Currency, number, number][])(
    'convierte de %s a %s con una referencia común',
    (from, to, amount, expected) => expect(convertCurrency(amount, from, to)).toBeCloseTo(expected),
  )

  it('mantiene la equivalencia transitiva sin redondear el cálculo intermedio', () => {
    const direct = convertCurrency(1350, 'ARS', 'EUR')
    const viaUsd = convertCurrency(convertCurrency(1350, 'ARS', 'USD'), 'USD', 'EUR')
    expect(viaUsd).toBeCloseTo(direct)
  })

  it.each([-1, NaN, Infinity, 1_000_001])('rechaza un importe fuera del dominio (%s)', (amount) => {
    expect(() => convertCurrency(amount, 'USD', 'ARS')).toThrow(RangeError)
  })

  it('aplica formato monetario es-AR e incluye el código de moneda', () => {
    expect(formatCurrency(1234.5, 'EUR')).toMatch(/EUR\s1\.234,50/)
  })
})

describe('entrada de importe', () => {
  it.each([['0', 0], ['1000000', 1000000], [' 12,35 ', 12.35], ['0.10', 0.1]] as const)(
    'acepta %s', (value, amount) => expect(parseDemoAmount(value)).toEqual({ amount }),
  )

  it.each(['', '  ', '-1', 'abc', '2e2', '1,2,3', '1,234', '1000000,01', '9'.repeat(400)])(
    'rechaza %s', (value) => expect(parseDemoAmount(value)).toHaveProperty('error'),
  )
})
