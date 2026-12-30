import { familyDemo } from '../../config/productDemo'
import { formatCurrency } from '../../domain/currency'

const { limits, approval } = familyDemo

export function ParentalControlPreview() {
  return (
    <figure className="parental-preview">
      <figcaption>Ejemplo de control parental · Datos ficticios</figcaption>
      <div className="limit-list">
        {([
          ['Límite diario', limits.daily],
          ['Límite semanal', limits.weekly],
        ] as const).map(([label, { amount, used }]) => (
          <div className="limit-item" key={label}>
            <div><strong>{label}</strong><span>{formatCurrency(used, 'ARS')} de {formatCurrency(amount, 'ARS')}</span></div>
            <progress aria-label={label} value={used} max={amount} />
          </div>
        ))}
      </div>
      <div className="approval-example">
        <span className="approval-icon" aria-hidden="true">↗</span>
        <div><p>Ejemplo de aprobación</p><strong>{approval.label}</strong><p>{formatCurrency(approval.amount, 'ARS')}</p></div>
        <span className="approval-status">{approval.status}</span>
      </div>
    </figure>
  )
}
