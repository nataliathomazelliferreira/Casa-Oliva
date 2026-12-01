const palette = [
  { name: 'Vermelho italiano', color: 'bg-italiano' },
  { name: 'Creme artesanal', color: 'bg-artesanal' },
  { name: 'Verde oliva', color: 'bg-oliva' },
  { name: 'Marrom madeira', color: 'bg-madeira' },
  { name: 'Café profundo', color: 'bg-cafe' },
] as const

export default function App() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 py-12 text-center">
      <div className="space-y-4">
        <h1 className="font-serif text-5xl sm:text-7xl">Casa Oliva</h1>
        <p className="text-xl sm:text-2xl">A tradição começa pelas mãos.</p>
        <p className="text-sm">Projeto demonstrativo — Fundação técnica.</p>
        <ul aria-label="Paleta Casa Oliva" className="mt-6 flex flex-wrap justify-center gap-2">
          {palette.map(({ name, color }) => (
            <li key={name}>
              <span aria-hidden="true" className={`block size-6 rounded-full border border-cafe ${color}`} />
              <span className="sr-only">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
