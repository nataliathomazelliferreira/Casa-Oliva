import { useEffect, useRef } from 'react'
import { AssetImage } from '../../components/ui/AssetImage'
import { Eyebrow } from '../../components/ui/Eyebrow'
import { formatMenuPrice } from '../../data/menu'
import type { MenuItem } from '../../data/menu'

export type DishSelection = { dish: MenuItem; trigger: HTMLButtonElement }

export function DishDetails({ selection }: { selection: DishSelection | null }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const dish = selection?.dish

  useEffect(() => {
    const element = dialog.current
    if (selection && element && !element.open) {
      element.showModal()
      element.scrollTop = 0
      closeButton.current?.focus({ preventScroll: true })
    }
  }, [selection])

  return (
    <dialog
      ref={dialog}
      className="dish-dialog"
      aria-labelledby="dish-dialog-title"
      onClose={() => selection?.trigger.focus({ preventScroll: true })}
    >
      {dish && (
        <div className="dish-dialog-layout">
          <div className="dish-dialog-top">
            <button ref={closeButton} type="button" className="button button--secondary" onClick={() => dialog.current?.close()}>
              Fechar detalhes
            </button>
          </div>
          <AssetImage asset={dish.image} width={dish.image.width} height={dish.image.height} loading="eager" />
          <div className="dish-dialog-copy">
            <Eyebrow>{dish.category}</Eyebrow>
            <h2 id="dish-dialog-title" className="type-section">{dish.name}</h2>
            <p className="dish-dialog-price">{formatMenuPrice(dish.price)}</p>
            <p>{dish.description}</p>
            <h3 className="type-subtitle">Ingredientes principais</h3>
            <ul>{dish.ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}</ul>
            <p className="type-secondary">Ingredientes e preço exclusivamente ilustrativos.</p>
          </div>
        </div>
      )}
    </dialog>
  )
}
