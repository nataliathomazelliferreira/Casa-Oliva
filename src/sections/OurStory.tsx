import { Container } from '../components/layout/Container'
import { AssetImage } from '../components/ui/AssetImage'
import { Ornament } from '../components/ui/Ornament'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { restaurantGallery } from '../data/photography'

export function OurStory() {
  const kitchen = restaurantGallery.find(({ id }) => id === 'cozinha-artesanal')

  return (
    <section id="historia" tabIndex={-1} className="home-section story-section" aria-labelledby="titulo-historia">
      <Container className="story-layout">
        <Reveal className="home-copy">
          <Ornament kind="olive" />
          <SectionHeading id="titulo-historia" label="Nossa essência">Há sabores que nos fazem sentir em casa.</SectionHeading>
          <p>Na Casa Oliva, acreditamos que a boa comida começa com ingredientes simples, mãos cuidadosas e tempo. Cada massa é uma celebração da tradição italiana e do prazer de compartilhar momentos especiais à mesa.</p>
          <p>Inspirados nas antigas cantinas italianas, unimos o aconchego de uma refeição em família à delicadeza de uma experiência gastronômica especial.</p>
        </Reveal>
        {kitchen && (
          <Reveal className="story-plate" effect="image" delay={.08}>
            <AssetImage asset={kitchen.image} width={kitchen.image.width} height={kitchen.image.height} objectPosition="50% 66%" />
          </Reveal>
        )}
      </Container>
    </section>
  )
}
