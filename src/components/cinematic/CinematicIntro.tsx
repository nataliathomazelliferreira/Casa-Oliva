import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { cinematicScenes } from '../../data/photography'
import { TextLink } from '../ui/TextLink'
import { CinematicScene } from './CinematicScene'

export function CinematicIntro() {
  const track = useRef<HTMLElement>(null)
  const reduced = useReducedMotion() === true
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  const [activeScene, setActiveScene] = useState(0)
  const activeIndex = useTransform(scrollYProgress, (progress) =>
    cinematicScenes.reduce((active, scene, index) => progress >= scene.intro.enter + .065 ? index : active, 0),
  )
  useMotionValueEvent(activeIndex, 'change', setActiveScene)

  return (
    <section id="inicio" tabIndex={-1} className="cinematic-track on-dark" ref={track} data-reduced={reduced} aria-label="Dos ingredientes à mesa">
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
            reduced={reduced}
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
