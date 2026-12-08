import { useState } from 'react'
import { FeaturedMenu } from '../../sections/FeaturedMenu'
import { DishDetails } from './DishDetails'
import type { DishSelection } from './DishDetails'
import type { OpenDish } from './DishCard'
import { MenuSection } from './MenuSection'

export function MenuExperience() {
  const [selection, setSelection] = useState<DishSelection | null>(null)
  const openDish: OpenDish = (dish, trigger) => setSelection({ dish, trigger })

  return (
    <>
      <FeaturedMenu onOpen={openDish} />
      <MenuSection onOpen={openDish} />
      <DishDetails selection={selection} />
    </>
  )
}
