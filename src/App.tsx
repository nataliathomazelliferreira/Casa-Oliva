import { Container } from './components/layout/Container'
import { BrandLogo } from './components/ui/BrandLogo'
import { DecorativeDivider } from './components/ui/DecorativeDivider'
import { Eyebrow } from './components/ui/Eyebrow'
import { TextLink } from './components/ui/TextLink'
import { PhotographyPreview } from './sections/PhotographyPreview'
import { StyleGuideSamples } from './sections/StyleGuideSamples'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <header id="inicio" className="masthead on-dark">
        <Container className="masthead-bar">
          <Eyebrow>Casa Oliva <span className="masthead-bar-dot" aria-hidden="true">·</span> Manual de marca</Eyebrow>
          <nav aria-label="Guia visual">
            <TextLink href="#paleta">Paleta</TextLink>
            <TextLink href="#tipografia">Tipografia</TextLink>
            <TextLink href="#componentes">Componentes</TextLink>
            <TextLink href="#fotografia">Fotografia</TextLink>
          </nav>
        </Container>
        <div className="masthead-frame">
          <div className="masthead-inside">
            <h1 className="brand-title">
              <span className="sr-only">Casa Oliva — Pasta Artigianale</span>
              <BrandLogo tone="light" alt="" />
            </h1>
            <DecorativeDivider />
            <p className="masthead-tagline">A tradição começa pelas mãos.</p>
          </div>
        </div>
        <div className="gingham masthead-gingham" aria-hidden="true" />
      </header>
      <main id="conteudo" tabIndex={-1}>
        <Container>
          <StyleGuideSamples />
          <PhotographyPreview />
        </Container>
      </main>
      <footer className="brand-footer on-dark">
        <Container>
          <BrandLogo variant="horizontal" tone="light" />
          <p className="type-feature">A tradição começa pelas mãos.</p>
          <DecorativeDivider />
          <p className="type-caption">Projeto demonstrativo · Identidade visual em avaliação</p>
          <TextLink href="#inicio">Voltar ao início <span aria-hidden="true">↑</span></TextLink>
        </Container>
      </footer>
    </>
  )
}
