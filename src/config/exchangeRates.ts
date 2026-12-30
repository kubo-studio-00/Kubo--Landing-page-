// Shared reference: simulated ARS equivalent for one unit of each currency.
export const exchangeRates = {
  ARS: 1,
  USD: 1200,
  EUR: 1320,
} as const

export type Currency = keyof typeof exchangeRates

export const currencyNames: Record<Currency, string> = {
  ARS: 'Peso argentino',
  USD: 'Dólar estadounidense',
  EUR: 'Euro',
}

export const currencies = Object.keys(exchangeRates) as Currency[]
export const maxDemoAmount = 1_000_000
