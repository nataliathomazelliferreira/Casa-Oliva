import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Container } from '../../components/layout/Container'
import { Button } from '../../components/ui/Button'
import { DecorativeDivider } from '../../components/ui/DecorativeDivider'
import { Eyebrow } from '../../components/ui/Eyebrow'
import { Reveal } from '../../components/ui/Reveal'
import { menuItems } from '../../data/menu'
import { editorialEase, motionDuration } from '../../lib/motion'
import type { MenuItem } from '../../data/menu'
import { DishCard } from './DishCard'
import type { OpenDish } from './DishCard'

const filters = ['Todas as massas', 'Massas longas', 'Massas recheadas'] as const satisfies readonly ('Todas as massas' | MenuItem['category'])[]
type Filter = typeof filters[number]

export function MenuSection({ onOpen }: { onOpen: OpenDish }) {
  const [filter, setFilter] = useState<Filter>('Todas as massas')
  const reduced = useReducedMotion()
  const dishes = filter === 'Todas as massas' ? menuItems : menuItems.filter(({ category }) => category === filter)

  return (
    <section id="cardapio" tabIndex={-1} className="home-section digital-menu" aria-labelledby="titulo-cardapio">
      <Container>
        <Reveal className="menu-introduction paper">
          <Eyebrow>Cardápio de massas artesanais</Eyebrow>
          <h2 className="type-main" lang="it" id="titulo-cardapio">Il nostro menù</h2>
          <p className="type-feature">Massas artesanais, preparadas com cuidado e servidas com afeto.</p>
          <DecorativeDivider />
          <p>Cada massa nasce de ingredientes escolhidos com cuidado e do respeito à tradição italiana. Descubra os sabores da nossa casa e encontre aquele que mais combina com você.</p>
        </Reveal>
        <p className="menu-demo type-secondary">Cardápio demonstrativo. Pratos, ingredientes e preços apresentados exclusivamente para fins ilustrativos.</p>
        <div className="menu-controls">
          <div className="menu-filters" role="group" aria-label="Filtrar por categoria">
            {filters.map((category) => (
              <Button
                key={category}
                variant={filter === category ? 'primary' : 'secondary'}
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {category}
              </Button>
            ))}
          </div>
          <p role="status" className="type-secondary">{dishes.length} {dishes.length === 1 ? 'prato' : 'pratos'}</p>
        </div>
        {dishes.length ? (
          <ul className="menu-grid" role="list">
            {dishes.map((dish) => (
              <motion.li
                key={dish.id}
                layout={reduced ? false : 'position'}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : motionDuration.feedback, ease: editorialEase }}
              >
                <DishCard dish={dish} onOpen={onOpen} showCategory />
              </motion.li>
            ))}
          </ul>
        ) : <p className="menu-empty">Nenhum prato nesta categoria.</p>}
        <div className="menu-ending">
          <DecorativeDivider />
          <h3 lang="it" className="type-section">Buon appetito!</h3>
          <p>Há sempre um bom motivo para reunir quem você ama à mesa.</p>
          <a className="button button--secondary" href="#reservas">Simular uma reserva</a>
        </div>
      </Container>
    </section>
  )
}
