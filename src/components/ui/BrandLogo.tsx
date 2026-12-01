const files = {
  vertical: 'logo-vertical',
  horizontal: 'logo-horizontal',
  compact: 'logo-reduzido',
  symbol: 'simbolo',
} as const

type BrandLogoProps = {
  variant?: keyof typeof files
  tone?: 'light' | 'dark'
  alt?: string
  className?: string
}

export function BrandLogo({ variant = 'vertical', tone = 'dark', alt, className = '' }: BrandLogoProps) {
  const label = variant === 'vertical' || variant === 'horizontal' ? 'Casa Oliva, Pasta Artigianale' : 'Casa Oliva'

  return (
    <img
      className={`brand-logo brand-logo--${variant} ${className}`}
      src={`${import.meta.env.BASE_URL}images/branding/${files[variant]}-${tone}.svg`}
      alt={alt ?? label}
    />
  )
}
