import { useState } from 'react'
import { familyDemo } from '../../config/productDemo'
import { formatCurrency } from '../../domain/currency'

const profiles = {
  student: { option: 'Soy estudiante', title: 'Tus primeras decisiones.', description: 'Practicá cómo administrar una mesada, comparar monedas y entender qué pasa con tu saldo.', highlights: ['Organizá una mesada simulada.', 'Revisá qué entra y qué sale.', 'Aprendé a elegir a tu ritmo.'] },
  guardian: { option: 'Soy tutor', title: 'Acompañá cada paso.', description: 'Explorá una vista familiar para conversar sobre gastos, límites y metas con el estudiante.', highlights: ['Acompañá una cuenta vinculada.', 'Revisá mesadas y límites.', 'Conversá sobre los movimientos.'] },
} as const

const { student, limits } = familyDemo
type Profile = keyof typeof profiles

function StudentPreview() {
  return (
    <>
      <div className="family-balance">
        <p>Saldo simulado</p>
        <strong>{formatCurrency(student.balance, 'ARS')}</strong>
        <ul aria-label="Monedas de ejemplo">
          {student.currencies.map((currency) => <li key={currency}>{currency}</li>)}
        </ul>
      </div>
      <p className="family-preview-label">Movimientos de ejemplo</p>
      <dl className="preview-rows">
        {student.movements.map(({ label, amount }) => (
          <div key={label} className={amount > 0 ? 'movement-in' : 'movement-out'}>
            <dt><span className="movement-icon" aria-hidden="true">{amount > 0 ? '↙' : '↗'}</span>{label}</dt>
            <dd>{amount > 0 ? '+' : ''}{formatCurrency(amount, 'ARS')}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}

function GuardianPreview() {
  return (
    <>
      <div className="family-balance family-linked">
        <span aria-hidden="true">{student.name[0]}</span>
        <div><p>Estudiante vinculado</p><strong>{student.name}</strong></div>
      </div>
      <dl className="preview-rows">
        <div><dt>Mesada de ejemplo</dt><dd>{formatCurrency(student.monthlyAllowance, 'ARS')}</dd></div>
        <div><dt>Límite diario</dt><dd>{formatCurrency(limits.daily.amount, 'ARS')}</dd></div>
        <div><dt>Límite semanal</dt><dd>{formatCurrency(limits.weekly.amount, 'ARS')}</dd></div>
        <div><dt>Último movimiento</dt><dd>{student.movements[1].label}</dd></div>
      </dl>
    </>
  )
}

export function FamilyProfileSwitcher() {
  const [profile, setProfile] = useState<Profile>('student')
  const { title, description, highlights } = profiles[profile]

  return (
    <>
      <fieldset className="profile-switch" aria-controls="family-perspective">
        <legend className="sr-only">Elegí una perspectiva</legend>
        <label>
          <input type="radio" name="family-profile" checked={profile === 'student'} onChange={() => setProfile('student')} />
          <span>{profiles.student.option}</span>
        </label>
        <label>
          <input type="radio" name="family-profile" checked={profile === 'guardian'} onChange={() => setProfile('guardian')} />
          <span>{profiles.guardian.option}</span>
        </label>
      </fieldset>

      <div id="family-perspective" className="product-split family-perspective">
        <div className="family-copy">
          <h3>{title}</h3>
          <p>{description}</p>
          <ul>{highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
        </div>
        <figure className="family-stage" data-profile={profile}>
          <figcaption>Vista ilustrativa · {profile === 'student' ? 'Estudiante' : 'Tutor'}</figcaption>
          <div className="family-preview" key={profile}>
            {profile === 'student' ? <StudentPreview /> : <GuardianPreview />}
          </div>
        </figure>
      </div>
    </>
  )
}
