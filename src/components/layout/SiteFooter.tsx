import { navigation } from '../../data/navigation'
import { Container } from './Container'
import { BrandLogo } from '../ui/BrandLogo'

export function SiteFooter() {
  return (
    <footer className="site-footer on-dark">
      <Container>
        <div className="site-footer-main">
          <div>
            <BrandLogo variant="horizontal" tone="light" />
            <p className="type-feature">A tradição começa pelas mãos.</p>
          </div>
          <nav aria-label="Navegação do rodapé">
            {navigation.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}
            <a href="#reservas">Reservas</a>
          </nav>
        </div>
        <div className="site-footer-disclaimer">
          <p>Casa Oliva é uma marca fictícia desenvolvida para fins demonstrativos. Não representa um restaurante em funcionamento. Cardápio, preços e reservas são exclusivamente ilustrativos.</p>
          <p>Desenvolvimento por NTF Studio</p>
        </div>
      </Container>
    </footer>
  )
}
