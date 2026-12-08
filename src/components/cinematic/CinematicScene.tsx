import { useState } from 'react'
import { easeInOut, interpolate, motion, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import type { CinematicSceneData } from '../../data/photography'
import { AssetImage } from '../ui/AssetImage'
import { BrandLogo } from '../ui/BrandLogo'
import { Eyebrow } from '../ui/Eyebrow'
import { Ornament } from '../ui/Ornament'

function useSceneValue(progress: MotionValue<number>, input: number[], output: number[], eased = false) {
  const sample = interpolate(input, output, { ease: eased ? easeInOut : undefined })
  return useTransform(() => sample(progress.get()))
}

export function CinematicScene({ scene, progress, first, last, active, reduced, loadImage, onFirstImageSettled }: {
  scene: CinematicSceneData
  progress: MotionValue<number>
  first: boolean
  last: boolean
  active: boolean
  reduced: boolean
  loadImage: boolean
  onFirstImageSettled: () => void
}) {
  const [loaded, setLoaded] = useState(false)
  const { image, intro, title, caption } = scene
  const { enter, exit, scale: magnification, drift, focalPoint } = intro
  const opacity = useSceneValue(progress, [enter, enter + .13], [0, 1], true)
  const scale = useSceneValue(progress, [enter, exit], magnification)
  const y = useSceneValue(progress, [enter, exit], drift)
  const copyOpacity = useSceneValue(
    progress,
    first ? [0, exit - .105, exit - .045] : last ? [enter + .065, enter + .14] : [enter + .065, enter + .14, exit - .105, exit - .045],
    first ? [1, 1, 0] : last ? [0, 1] : [0, 1, 1, 0],
  )
  const copyY = useSceneValue(progress, [enter, enter + .13, exit], [10, 0, -8])

  return (
    <article className="cinematic-scene" data-active={active} aria-labelledby={`filme-${scene.id}`}>
      <motion.div className="cinematic-image" data-ready={first || loaded}
        style={reduced ? undefined : { opacity: first ? 1 : opacity, scale, y }}
      >
        {loadImage && (
          <AssetImage
            asset={image}
            width={image.width}
            height={image.height}
            objectPosition={focalPoint}
            priority={first}
            loading={reduced ? 'lazy' : 'eager'}
            fetchPriority={first ? undefined : 'low'}
            onReady={() => {
              setLoaded(true)
              if (first) onFirstImageSettled()
            }}
            onFailure={first ? onFirstImageSettled : undefined}
          />
        )}
      </motion.div>
      <motion.div className="cinematic-copy" style={reduced ? undefined : { opacity: copyOpacity, y: copyY }}>
        <div className="cinematic-copy-inner">
          <Eyebrow>{title}</Eyebrow>
          <h2 id={`filme-${scene.id}`}>{caption}</h2>
          <p>{intro.detail}</p>
          {last && (
            <div className="cinematic-finale">
              <Ornament />
              <BrandLogo variant="horizontal" tone="light" alt="" />
              <a className="button button--light" href="#cardapio">Conheça nosso cardápio</a>
            </div>
          )}
        </div>
      </motion.div>
    </article>
  )
}
