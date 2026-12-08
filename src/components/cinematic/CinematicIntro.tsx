import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { cinematicScenes } from '../../data/photography'
import { TextLink } from '../ui/TextLink'
import { CinematicScene } from './CinematicScene'

const shortViewport = '(max-height: 34.999rem)'

function subscribeToHeight(notify: () => void) {
  const query = window.matchMedia(shortViewport)
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}

function isShortViewport() {
  return window.matchMedia(shortViewport).matches
}

export function CinematicIntro() {
  const track = useRef<HTMLElement>(null)
  const reduced = useReducedMotion() === true
  const short = useSyncExternalStore(subscribeToHeight, isShortViewport)
  const staticLayout = reduced || short
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  const [activeScene, setActiveScene] = useState(0)
  const [firstImageSettled, setFirstImageSettled] = useState(false)
  const [preparedScene, setPreparedScene] = useState(0)

  useEffect(() => {
    if (!firstImageSettled) return
    let paint = 0
    const nextFrame = requestAnimationFrame(() => {
      paint = requestAnimationFrame(() => setPreparedScene((previous) => Math.max(previous, 1)))
    })
    return () => {
      cancelAnimationFrame(nextFrame)
      cancelAnimationFrame(paint)
    }
  }, [firstImageSettled])

  const nextPhoto = useTransform(scrollYProgress, (progress) =>
    cinematicScenes.reduce((next, scene, index) => progress >= scene.intro.enter - .14 ? index : next, 0),
  )
  useMotionValueEvent(nextPhoto, 'change', (index) => {
    setPreparedScene((previous) => Math.max(previous, index))
  })
  const activeIndex = useTransform(scrollYProgress, (progress) =>
    cinematicScenes.reduce((active, scene, index) => progress >= scene.intro.enter + .065 ? index : active, 0),
  )
  useMotionValueEvent(activeIndex, 'change', setActiveScene)

  return (
    <section id="inicio" tabIndex={-1} className="cinematic-track on-dark" ref={track} data-reduced={staticLayout} aria-label="Dos ingredientes à mesa">
      <div className="cinematic-stage">
        <div className="cinematic-header">
          <h1 className="sr-only">Casa Oliva — Massas Artesanais Italianas</h1>
          <TextLink href="#historia" className="cinematic-skip">Pular introdução</TextLink>
        </div>

        {cinematicScenes.map((scene, index) => (
          <CinematicScene
            key={scene.id}
            scene={scene}
            progress={scrollYProgress}
            first={index === 0}
            last={index === cinematicScenes.length - 1}
            active={activeScene === index}
            reduced={staticLayout}
            loadImage={staticLayout || index <= preparedScene}
            onFirstImageSettled={() => setFirstImageSettled(true)}
          />
        ))}

        <div className="cinematic-footer">
          <span className="cinematic-demo">Projeto demonstrativo</span>
          <div className="cinematic-progress">
            <div className="cinematic-chapters" aria-label="Etapas da narrativa">
              {cinematicScenes.map((scene, index) => (
                <span key={scene.id} aria-current={activeScene === index ? 'step' : undefined}>
                  <b>{String(index + 1).padStart(2, '0')}</b> <span className="cinematic-chapter-title">{scene.intro.chapter}</span>
                </span>
              ))}
            </div>
            <div className="cinematic-progress-line" aria-hidden="true">
              <motion.div style={{ scaleX: scrollYProgress }} />
            </div>
          </div>
          <span className="cinematic-scroll" aria-hidden="true">Role ↓</span>
        </div>
      </div>
    </section>
  )
}
