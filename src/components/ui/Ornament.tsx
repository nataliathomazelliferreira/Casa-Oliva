export function Ornament({ kind = 'diamond' }: { kind?: 'diamond' | 'olive' }) {
  if (kind === 'olive') {
    return <img className="olive-ornament" src={`${import.meta.env.BASE_URL}images/branding/ramo.svg`} alt="" />
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="diamond-ornament">
      <path d="M10 2 18 10 10 18 2 10Z" fill="none" stroke="currentColor" />
      <path d="M10 7 13 10 10 13 7 10Z" fill="currentColor" />
    </svg>
  )
}
