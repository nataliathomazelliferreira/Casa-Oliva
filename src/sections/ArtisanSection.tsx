import { Container } from '../components/layout/Container'
import { AssetImage } from '../components/ui/AssetImage'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { cinematicScenes } from '../data/photography'

const principles = [
  ['Ingredientes escolhidos com cuidado', 'Farinha, ovos frescos e ingredientes que deixam o sabor da massa aparecer.'],
  ['Produção artesanal', 'Abrimos, cortamos e recheamos a massa à mão.'],
  ['Respeito ao tempo de preparo', 'A massa descansa antes de ser aberta. Cada formato pede seu próprio tempo de cocção.'],
]

export function ArtisanSection() {
  const preparation = cinematicScenes.find(({ id }) => id === '02-preparo')

  return (
    <section className="home-section artisan-section on-dark" aria-labelledby="titulo-processo">
      <Container className="artisan-layout">
        <Reveal>
          <SectionHeading id="titulo-processo" label="Nosso processo">A tradição começa pelas mãos.</SectionHeading>
          {preparation && (
            <AssetImage asset={preparation.image} width={preparation.image.width} height={preparation.image.height} />
          )}
        </Reveal>
        <Reveal delay={.08} effect="fade">
          <dl className="artisan-principles">
            {principles.map(([title, text]) => (
              <div key={title}><dt className="type-subtitle">{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  )
}
