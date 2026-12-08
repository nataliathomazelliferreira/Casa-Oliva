import { Container } from '../components/layout/Container'
import { AssetImage } from '../components/ui/AssetImage'
import { DecorativeDivider } from '../components/ui/DecorativeDivider'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { restaurantGallery } from '../data/photography'

export function ReservationCTA() {
  const table = restaurantGallery.find(({ id }) => id === 'mesa-posta')
  return (
    <section id="reservas" tabIndex={-1} className="reservation-section on-dark" aria-labelledby="titulo-reserva">
      {table && <AssetImage className="reservation-photo" asset={table.image} width={table.image.width} height={table.image.height} objectPosition="50% 62%" />}
      <Container className="reservation-inner">
        <Reveal className="reservation-copy">
          <DecorativeDivider />
          <SectionHeading id="titulo-reserva" label="Reservas demonstrativas">Uma mesa espera por você.</SectionHeading>
          <p>Reúna quem você ama e descubra o prazer de uma massa preparada com cuidado.</p>
          <details className="reservation-disclosure">
            <summary className="button button--light">Simular uma reserva</summary>
            <p>A simulação de reservas estará disponível na etapa dedicada a essa funcionalidade. Esta apresentação é demonstrativa.</p>
          </details>
        </Reveal>
      </Container>
    </section>
  )
}
