import { Container } from '../components/layout/Container'
import { AssetImage } from '../components/ui/AssetImage'
import { Ornament } from '../components/ui/Ornament'
import { SectionHeading } from '../components/ui/SectionHeading'
import { restaurantGallery } from '../data/photography'
import { ReservationFlow } from '../features/reservations/ReservationFlow'

export function ReservationCTA() {
  const table = restaurantGallery.find(({ id }) => id === 'mesa-posta')

  return (
    <section id="reservas" tabIndex={-1} className="home-section reservations-section" aria-labelledby="titulo-reserva">
      <Container className="reservations-layout">
        <div className="reservations-editorial">
          <Ornament kind="olive" />
          <SectionHeading id="titulo-reserva" label="Reserve sua mesa">Uma mesa espera por você.</SectionHeading>
          <p>Reúna quem você ama e descubra o prazer de uma massa preparada com cuidado. Afinal, os melhores momentos acontecem à mesa.</p>
          <a className="button button--secondary" href="#simulacao-reserva">Simular uma reserva</a>
          {table && <AssetImage asset={table.image} width={table.image.width} height={table.image.height} />}
        </div>
        <div id="simulacao-reserva" tabIndex={-1} className="reservations-form-wrap">
          <p className="type-secondary">Simulação de reserva — projeto demonstrativo.</p>
          <ReservationFlow />
        </div>
      </Container>
    </section>
  )
}
