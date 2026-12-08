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
      <p className="photo-intro">Quatro cenas do preparo artesanal, seis pratos e três ambientes da Casa Oliva. As fotografias foram geradas por inteligência artificial para este projeto demonstrativo.</p>

      <section className="photo-group" aria-labelledby="titulo-storyboard">
        <h3 id="titulo-storyboard" className="type-subtitle">Storyboard</h3>
        <p className="type-secondary">Quatro cenas · Do preparo ao prato final</p>
        <ol className="photo-grid">
          {cinematicScenes.map(({ id, title, caption, description, image }, index) => (
            <li key={id}>
              <AssetImage asset={image} width={image.width} height={image.height} objectFit="contain" />
              <Eyebrow>Cena {String(index + 1).padStart(2, '0')}</Eyebrow>
              <h4 className="type-subtitle">{title}</h4>
              <p className="type-feature">{caption}</p>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="photo-group" id="previa-cardapio" tabIndex={-1} aria-labelledby="titulo-previa-menu">
        <h3 id="titulo-previa-menu" className="type-subtitle">Prévia dos pratos</h3>
        <p className="type-secondary">Pratos e preços demonstrativos</p>
        <ul className="photo-grid photo-grid--three" role="list">
          {menuItems.map(({ id, name, category, price, ingredients, description, image }) => (
            <li key={id}>
              <AssetImage asset={image} width={image.width} height={image.height} objectFit="contain" />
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
        <p className="type-secondary">Ambientes fictícios</p>
        <ul className="photo-grid photo-grid--three" role="list">
          {restaurantGallery.map(({ id, title, image }) => (
            <li key={id}>
              <AssetImage asset={image} width={image.width} height={image.height} objectFit="contain" />
              <h4 className="type-subtitle">{title}</h4>
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}
