import type { Currency } from './exchangeRates'

export const familyDemo = {
  student: {
    name: 'Sofi',
    balance: 18500,
    monthlyAllowance: 6500,
    currencies: ['ARS', 'USD', 'EUR'] satisfies Currency[],
    movements: [
      { label: 'Mesada recibida', amount: 6500 },
      { label: 'Materiales de estudio', amount: -1800 },
    ],
  },
  limits: {
    daily: { amount: 5000, used: 1800 },
    weekly: { amount: 18000, used: 8200 },
  },
  approval: {
    label: 'Libros para clase',
    amount: 7400,
    status: 'Pendiente de revisión',
  },
} as const
