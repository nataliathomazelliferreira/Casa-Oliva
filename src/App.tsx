import { lazy, Suspense, useEffect } from 'react'
import { CinematicIntro } from './components/cinematic/CinematicIntro'
import { SiteFooter } from './components/layout/SiteFooter'
import { SiteHeader } from './components/layout/SiteHeader'
import { ArtisanSection } from './sections/ArtisanSection'
import { MenuExperience } from './features/menu/MenuExperience'
import { OurStory } from './sections/OurStory'
import { ReservationCTA } from './sections/ReservationCTA'
import { RestaurantGallery } from './sections/RestaurantGallery'

const DevGuide = import.meta.env.DEV ? lazy(() => import('./sections/DevGuide')) : null

export default function App() {
  if (DevGuide && new URLSearchParams(window.location.search).get('guia') === '1') {
    return <Suspense fallback={<p>Carregando guia visual…</p>}><DevGuide /></Suspense>
  }

  return <Homepage />
}

function Homepage() {
  useEffect(() => {
    const fragment = window.location.hash.slice(1)
    if (!fragment || window.scrollY !== 0) return

    // On a cold navigation, the browser may look for the fragment before React mounts.
    let id: string
    try {
      id = decodeURIComponent(fragment)
    } catch {
      return
    }

    document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <div className="home-page">
      <a className="skip-link" href="#historia">Ir para o conteúdo</a>
      <SiteHeader />
      <main>
        <CinematicIntro />
        <div className="gingham home-gingham" aria-hidden="true" />
        <OurStory />
        <ArtisanSection />
        <MenuExperience />
        <RestaurantGallery />
        <ReservationCTA />
      </main>
      <SiteFooter />
    </div>
  )
}
