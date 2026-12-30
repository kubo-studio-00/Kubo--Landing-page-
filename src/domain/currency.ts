import { exchangeRates, maxDemoAmount } from '../config/exchangeRates'
import type { Currency } from '../config/exchangeRates'

type AmountResult =
  | { amount: number; error?: never }
  | { amount?: never; error: string }

export function parseDemoAmount(input: string): AmountResult {
  const value = input.trim()
  if (!value) return { error: 'Ingresá un importe.' }
  if (/^-/.test(value)) return { error: 'Ingresá un importe mayor o igual a cero.' }
  if (!/^\d+(?:[,.]\d{1,2})?$/.test(value)) {
    return { error: 'Usá números sin separador de miles y hasta dos decimales.' }
  }

  const amount = Number(value.replace(',', '.'))
  if (amount > maxDemoAmount) return { error: 'El importe máximo es 1.000.000.' }
  return { amount }
}

export function convertCurrency(amount: number, from: Currency, to: Currency): number {
  if (!Number.isFinite(amount) || amount < 0 || amount > maxDemoAmount) {
    throw new RangeError('Importe fuera del rango de la demostración')
  }
  return from === to ? amount : amount * exchangeRates[from] / exchangeRates[to]
}

export function formatCurrency(amount: number, currency: Currency): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency,
    currencyDisplay: 'code',
  }).format(amount)
}
