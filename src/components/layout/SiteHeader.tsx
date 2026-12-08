import { useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useMotionValueEvent, useScroll } from 'motion/react'
import { BrandLogo } from '../ui/BrandLogo'
import { Container } from './Container'

import { navigation } from '../../data/navigation'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24)
  const toggle = useRef<HTMLButtonElement>(null)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24))

  return (
    <header className="site-header on-dark" data-solid={scrolled || open} onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }}>
      <Container className="site-header-inner">
        <a className="site-wordmark" href="#inicio" onClick={() => setOpen(false)}>
          <BrandLogo variant="horizontal" tone="light" />
        </a>
        <button
          ref={toggle}
          type="button"
          className="site-menu-toggle"
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          {open ? 'Fechar' : 'Menu'}
        </button>
        <nav id="site-navigation" className="site-navigation" data-open={open} aria-label="Navegação principal">
          {navigation.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="button button--light" href="#reservas" onClick={() => setOpen(false)}>Reservar uma mesa</a>
        </nav>
      </Container>
    </header>
  )
}
