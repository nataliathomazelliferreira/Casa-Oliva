import type { ComponentPropsWithoutRef } from 'react'

export function Eyebrow({ className = '', ...props }: ComponentPropsWithoutRef<'p'>) {
  return <p {...props} className={`eyebrow ${className}`} />
}
