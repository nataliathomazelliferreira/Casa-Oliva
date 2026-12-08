import { AssetImage } from '../../components/ui/AssetImage'
import { Button } from '../../components/ui/Button'
import { formatMenuPrice } from '../../data/menu'
import type { MenuItem } from '../../data/menu'

export type OpenDish = (dish: MenuItem, trigger: HTMLButtonElement) => void

export function DishCard({ dish, onOpen, showCategory = false }: {
  dish: MenuItem
  onOpen: OpenDish
  showCategory?: boolean
}) {
  const { name, category, description, image, price } = dish

  return (
    <article className="dish-card">
      <AssetImage asset={image} width={image.width} height={image.height} />
      {showCategory && <p className="dish-category type-secondary">{category}</p>}
      <div className="dish-heading">
        <h3 className="type-subtitle">{name}</h3>
        <p>{formatMenuPrice(price)}</p>
      </div>
      <p>{description}</p>
      <Button variant="editorial" aria-label={`Ver detalhes de ${name}`}
        onClick={(event) => onOpen(dish, event.currentTarget)}>
        Ver detalhes
      </Button>
    </article>
  )
}
