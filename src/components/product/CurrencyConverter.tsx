import { useState } from 'react'
import { currencies } from '../../config/exchangeRates'
import type { Currency } from '../../config/exchangeRates'
import { convertCurrency, formatCurrency, parseDemoAmount } from '../../domain/currency'

interface CurrencySelectorProps {
  label: string
  value: Currency
  onChange: (currency: Currency) => void
}

function CurrencySelector({ label, value, onChange }: CurrencySelectorProps) {
  return (
    <label className="converter-field">
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value as Currency)}>
        {currencies.map((currency) => (
          <option key={currency} value={currency}>{currency}</option>
        ))}
      </select>
    </label>
  )
}

export function CurrencyConverter() {
  const [input, setInput] = useState('12000')
  const [pair, setPair] = useState<{ from: Currency; to: Currency }>({ from: 'ARS', to: 'USD' })
  const parsed = parseDemoAmount(input)
  const result = parsed.amount === undefined
    ? '—'
    : formatCurrency(convertCurrency(parsed.amount, pair.from, pair.to), pair.to)

  return (
    <div className="converter" role="group" aria-label="Conversor de monedas simulado" aria-describedby="converter-note">
      <label className="converter-field" htmlFor="converter-amount">Importe</label>
      <input
        id="converter-amount"
        type="text"
        inputMode="decimal"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        aria-invalid={Boolean(parsed.error)}
        aria-describedby={parsed.error ? 'converter-help converter-error' : 'converter-help'}
      />
      <p id="converter-help" className="converter-help">Hasta 1.000.000, sin separador de miles.</p>
      {parsed.error && <p id="converter-error" className="converter-error">{parsed.error}</p>}
      <div className="converter-pair">
        <CurrencySelector label="Moneda de origen" value={pair.from} onChange={(from) => setPair({ ...pair, from })} />
        <button
          type="button"
          className="converter-swap"
          aria-label="Intercambiar monedas"
          onClick={() => setPair(({ from, to }) => ({ from: to, to: from }))}
        >
          <span aria-hidden="true">⇄</span>
        </button>
        <CurrencySelector label="Moneda de destino" value={pair.to} onChange={(to) => setPair({ ...pair, to })} />
      </div>
      <div className="converter-result">
        <p id="converter-result-label">Equivalencia simulada</p>
        <output aria-labelledby="converter-result-label" aria-live="polite" aria-atomic="true">
          {result}
          {parsed.error && <span className="sr-only">. {parsed.error}</span>}
        </output>
      </div>
      <p id="converter-note" className="converter-help">Tasas ficticias. Esta calculadora no permite realizar operaciones.</p>
    </div>
  )
}
