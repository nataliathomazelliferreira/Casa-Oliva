import { Container } from '../components/layout/Container'
import { AssetImage } from '../components/ui/AssetImage'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { restaurantGallery } from '../data/photography'

export function RestaurantGallery() {
  return (
    <section id="ambiente" tabIndex={-1} className="home-section restaurant-section" aria-labelledby="titulo-ambiente">
      <Container>
        <Reveal className="restaurant-heading home-copy">
          <SectionHeading id="titulo-ambiente" label="O ambiente">Mais do que uma refeição.</SectionHeading>
          <p>Um espaço pensado para desacelerar, compartilhar histórias e aproveitar os pequenos prazeres de estar à mesa.</p>
        </Reveal>
        <div className="restaurant-photos">
          {restaurantGallery.map(({ id, title, image }, index) => (
            <figure key={id}>
              <Reveal effect="image" delay={index * .07}>
                <AssetImage asset={image} width={image.width} height={image.height} />
              </Reveal>
              <figcaption>{title}</figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
