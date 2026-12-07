import { AssetImage } from '../components/ui/AssetImage'
import { Eyebrow } from '../components/ui/Eyebrow'
import { SectionHeading } from '../components/ui/SectionHeading'
import { menuItems } from '../data/menu'
import { cinematicScenes, restaurantGallery } from '../data/photography'

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function PhotographyPreview() {
  return (
    <section className="guide-section photo-preview" id="fotografia" aria-labelledby="titulo-fotografia">
      <SectionHeading id="titulo-fotografia" label="Recursos fotográficos">Dos ingredientes à mesa</SectionHeading>
      <p className="photo-intro">Storyboards e enquadramentos para avaliação. Os grafismos da marca já estão disponíveis. As fotografias serão produzidas externamente.</p>

      <section className="photo-group" aria-labelledby="titulo-storyboard">
        <h3 id="titulo-storyboard" className="type-subtitle">Storyboard</h3>
        <p className="type-secondary">16:9 · Até 1920 × 1080 px</p>
        <ol className="photo-grid">
          {cinematicScenes.map(({ id, title, caption, description, image }, index) => (
            <li key={id}>
              <AssetImage asset={image} width={1920} height={1080} />
              <Eyebrow>Cena {String(index + 1).padStart(2, '0')}</Eyebrow>
              <h4 className="type-subtitle">{title}</h4>
              <p className="type-feature">{caption}</p>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="photo-group" aria-labelledby="titulo-previa-menu">
        <h3 id="titulo-previa-menu" className="type-subtitle">Prévia dos pratos</h3>
        <p className="type-secondary">4:3 · Até 960 × 720 px · Pratos e preços demonstrativos</p>
        <ul className="photo-grid photo-grid--three" role="list">
          {menuItems.map(({ id, name, category, price, ingredients, description, image }) => (
            <li key={id}>
              <AssetImage asset={image} width={960} height={720} />
              <Eyebrow>{category}</Eyebrow>
              <h4 className="type-subtitle">{name}</h4>
              <p>{description}</p>
              <p className="type-secondary">Ingredientes principais · {ingredients.join(', ')}</p>
              <p className="photo-price">{brl.format(price)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="photo-group" aria-labelledby="titulo-previa-ambiente">
        <h3 id="titulo-previa-ambiente" className="type-subtitle">Ambientes da Casa Oliva</h3>
        <p className="type-secondary">3:2 proposto · Até 1600 px de largura · Ambientes fictícios</p>
        <ul className="photo-grid photo-grid--three" role="list">
          {restaurantGallery.map(({ id, title, image }) => (
            <li key={id}>
              <AssetImage asset={image} width={1599} height={1066} />
              <h4 className="type-subtitle">{title}</h4>
              <p>{image.alt}</p>
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}
