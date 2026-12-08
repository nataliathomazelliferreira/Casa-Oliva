import { Container } from '../components/layout/Container'
import { AssetImage } from '../components/ui/AssetImage'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { menuItems } from '../data/menu'

const featuredIds = new Set(['tagliatelle-pomodoro', 'pappardelle-ragu', 'ravioli-ricotta'])
const prices = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

function DishList({ dishes }: { dishes: typeof menuItems }) {
  return (
    <ul role="list" className="featured-dishes">
      {dishes.map(({ id, name, description, image, price }, index) => (
        <li key={id}>
          <Reveal delay={index * .06}>
            <AssetImage asset={image} width={image.width} height={image.height} />
            <div className="dish-heading">
              <h3 className="type-subtitle">{name}</h3>
              <p>{prices.format(price)}</p>
            </div>
            <p>{description}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}

export function FeaturedMenu() {
  const featured = menuItems.filter(({ id }) => featuredIds.has(id))
  const remaining = menuItems.filter(({ id }) => !featuredIds.has(id))
  return (
    <section id="cardapio" tabIndex={-1} className="home-section featured-section" aria-labelledby="titulo-cardapio">
      <Container>
        <Reveal className="featured-heading">
          <SectionHeading id="titulo-cardapio" label="Massas artesanais">Sabores da nossa casa.</SectionHeading>
          <p className="type-feature">Feito à mão. Servido com afeto.</p>
          <p className="type-secondary">Cardápio e preços demonstrativos</p>
        </Reveal>
        <DishList dishes={featured} />
        <details className="featured-disclosure">
          <summary className="button button--secondary">
            <span className="label-closed">Ver cardápio completo</span>
            <span className="label-open">Recolher cardápio</span>
          </summary>
          <DishList dishes={remaining} />
        </details>
      </Container>
    </section>
  )
}
