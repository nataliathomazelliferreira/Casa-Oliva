import type { ReactNode } from 'react'
import { Eyebrow } from './Eyebrow'

export function SectionHeading({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <header className="section-heading">
      <Eyebrow>{label}</Eyebrow>
      <h2 id={id} className="type-section">{children}</h2>
    </header>
  )
}
