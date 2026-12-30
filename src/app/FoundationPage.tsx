import { BrandMark } from '../components/BrandMark'
import { Container } from '../components/Container'
import { FoundationPreview } from '../sections/FoundationPreview'

export default function FoundationPage() {
  return (
    <>
      <header className="border-b border-line bg-paper py-5">
        <Container><BrandMark /></Container>
      </header>
      <main>
        <Container><FoundationPreview /></Container>
      </main>
    </>
  )
}
