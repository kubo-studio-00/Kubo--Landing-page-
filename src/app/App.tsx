import { useEffect } from 'react'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { resolveAuthLinks } from '../config/navigation'
import { Hero } from '../sections/Hero'
import { ProductBenefits } from '../sections/ProductBenefits'
import { MulticurrencyExperience } from '../sections/MulticurrencyExperience'
import { FamilyExperience } from '../sections/FamilyExperience'
import { ParentalControl } from '../sections/ParentalControl'
import { EducationalExperience } from '../sections/EducationalExperience'
import { HowItWorks } from '../sections/HowItWorks'
import { FinalCallToAction } from '../sections/FinalCallToAction'

export function App() {
  const access = resolveAuthLinks({
    VITE_LOGIN_URL: import.meta.env.VITE_LOGIN_URL,
    VITE_REGISTER_URL: import.meta.env.VITE_REGISTER_URL,
  })

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView()
  }, [])

  return (
    <>
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <SiteHeader {...access} />
      <main id="contenido" tabIndex={-1}>
        <Hero register={access.register} />
        <ProductBenefits />
        <MulticurrencyExperience />
        <FamilyExperience />
        <ParentalControl />
        <EducationalExperience />
        <HowItWorks registrationAvailable={Boolean(access.register)} />
        <FinalCallToAction register={access.register} />
      </main>
      <SiteFooter />
    </>
  )
}
