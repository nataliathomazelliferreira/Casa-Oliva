import { Container } from '../components/layout/Container'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { menuItems } from '../data/menu'
import { DishCard } from '../features/menu/DishCard'
import type { OpenDish } from '../features/menu/DishCard'

const featuredIds = new Set(['tagliatelle-pomodoro', 'pappardelle-ragu', 'ravioli-ricotta'])

export function FeaturedMenu({ onOpen }: { onOpen: OpenDish }) {
  const featured = menuItems.filter(({ id }) => featuredIds.has(id))
  return (
    <section className="home-section featured-section" aria-labelledby="titulo-destaques">
      <Container>
        <Reveal className="featured-heading">
          <SectionHeading id="titulo-destaques" label="Massas artesanais">Sabores da nossa casa.</SectionHeading>
          <p className="type-feature">Feito à mão. Servido com afeto.</p>
          <p className="type-secondary">Cardápio e preços demonstrativos</p>
        </Reveal>
        <ul role="list" className="featured-dishes">
          {featured.map((dish, index) => (
            <li key={dish.id}>
              <Reveal effect="fade" delay={index * .06}><DishCard dish={dish} onOpen={onOpen} /></Reveal>
            </li>
          ))}
        </ul>
        <a className="button button--secondary featured-menu-link" href="#cardapio">Ver cardápio completo</a>
      </Container>
    </section>
  )
}
