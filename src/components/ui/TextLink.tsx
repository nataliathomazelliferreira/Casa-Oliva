import type { ComponentPropsWithoutRef } from 'react'

export function TextLink({ className = '', ...props }: ComponentPropsWithoutRef<'a'>) {
  return <a {...props} className={`text-link ${className}`} />
}
