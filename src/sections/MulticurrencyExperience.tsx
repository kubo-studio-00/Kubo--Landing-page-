import { CurrencyConverter } from '../components/product/CurrencyConverter'
import { SectionHeading } from '../components/product/SectionHeading'
import { currencies, currencyNames } from '../config/exchangeRates'

export function MulticurrencyExperience() {
  return (
    <section id="multidivisa" tabIndex={-1} className="scene product-section exchange-section" aria-labelledby="multidivisa-title">
      <div className="marketing-shell product-split">
        <div>
          <SectionHeading id="multidivisa-title" eyebrow="Explorá sin límites" title="Tres monedas. Más posibilidades.">
            Cambiá el importe o las monedas para ver cómo se calcula una equivalencia.
          </SectionHeading>
          <dl className="exchange-currencies">
            {currencies.map((currency) => (
              <div key={currency}><dt>{currency}</dt><dd>{currencyNames[currency]}</dd></div>
            ))}
          </dl>
          <div className="currency-scene-art" aria-hidden="true">
            <span>$</span><span>€</span><span>US$</span>
          </div>
        </div>
        <CurrencyConverter />
      </div>
    </section>
  )
}
