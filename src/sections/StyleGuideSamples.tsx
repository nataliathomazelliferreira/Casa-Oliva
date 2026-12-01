import { BrandLogo } from '../components/ui/BrandLogo'
import { DecorativeDivider } from '../components/ui/DecorativeDivider'
import { Ornament } from '../components/ui/Ornament'
import { SectionHeading } from '../components/ui/SectionHeading'
import { palette } from '../data/palette'
import { ComponentSampler } from './ComponentSampler'

const typeSamples = [
  { name: 'Título principal', className: 'type-main', text: 'À mesa' },
  { name: 'Título de seção', className: 'type-section', text: 'Tempo e tradição' },
  { name: 'Subtítulo', className: 'type-subtitle', text: 'Feito à mão, sem pressa' },
  { name: 'Texto de destaque', className: 'type-feature', text: 'Uma receita é também uma lembrança.' },
  { name: 'Texto convencional', className: 'type-body', text: 'Farinha, ovos e tempo dão forma à massa fresca.' },
  { name: 'Texto secundário', className: 'type-secondary', text: 'O preparo acompanha o ritmo de cada ingrediente.' },
  { name: 'Legenda', className: 'type-caption', text: 'Massa aberta à mão' },
  { name: 'Label', className: 'field-label', text: 'Ingrediente' },
  { name: 'Navegação', className: 'type-navigation', text: 'Paleta' },
  { name: 'Botão', className: 'type-button', text: 'Validar exemplo' },
]

export function StyleGuideSamples() {
  return (
    <>
      <section className="guide-section concept editorial-grid" aria-labelledby="conceito">
        <SectionHeading id="conceito" label="Conceito">O tempo é um<br />ingrediente.</SectionHeading>
        <div className="concept-copy">
          <Ornament kind="olive" />
          <p className="type-feature">Farinha nas mãos. A mesa posta.</p>
          <p>A Casa Oliva nasce do cuidado de fazer massa à mão. Entre a farinha sobre a madeira e o prato à mesa, o tempo dá forma à massa e mantém viva a tradição.</p>
        </div>
      </section>
      <section id="paleta" className="guide-section" aria-labelledby="titulo-paleta">
        <SectionHeading id="titulo-paleta" label="Paleta">As cores da cantina</SectionHeading>
        <ul className="palette-grid">
          {palette.map(({ name, color, hex }) => (
            <li key={name}>
              <div className={`swatch ${color}`} aria-hidden="true" />
              <span className="swatch-name">{name}</span>
              <span className="type-caption">{hex}</span>
            </li>
          ))}
        </ul>
        <ul className="combination-grid" aria-label="Combinações da paleta">
          <li className="combination combination--cream">Vermelho sobre creme</li>
          <li className="combination combination--olive on-dark">Creme sobre oliva</li>
          <li className="combination combination--coffee on-dark">Creme sobre café</li>
        </ul>
      </section>
      <section id="tipografia" className="guide-section" aria-labelledby="titulo-tipografia">
        <SectionHeading id="titulo-tipografia" label="Tipografia">A voz da Casa Oliva</SectionHeading>
        <div className="editorial-grid type-families">
          <div>
            <p className="type-display display-sample">Aa</p>
            <p className="type-subtitle">Cormorant Garamond</p>
            <p className="type-caption">Display, títulos e destaques editoriais</p>
          </div>
          <div>
            <p className="type-display display-sample type-sans">Aa</p>
            <p className="type-subtitle type-sans">DM Sans</p>
            <p className="type-caption">Textos, navegação e formulários</p>
          </div>
        </div>
        <dl className="type-scale">
          {typeSamples.map(({ name, className, text }) => (
            <div key={name}><dt className="type-caption">{name}</dt><dd className={className}>{text}</dd></div>
          ))}
        </dl>
      </section>
      <section className="guide-section" aria-labelledby="logotipos">
        <SectionHeading id="logotipos" label="Logotipos">A assinatura da casa</SectionHeading>
        <div className="logo-grid">
          <figure className="logo-tile logo-tile--cream"><BrandLogo /><figcaption>Vertical · Fundo claro</figcaption></figure>
          <figure className="logo-tile logo-tile--red on-dark"><BrandLogo variant="horizontal" tone="light" /><figcaption>Horizontal · Fundo escuro</figcaption></figure>
          <figure className="logo-tile logo-tile--coffee on-dark"><BrandLogo variant="compact" tone="light" /><figcaption>Assinatura reduzida</figcaption></figure>
          <figure className="logo-tile logo-tile--cream"><BrandLogo variant="symbol" alt="Ramo de oliveira da Casa Oliva" /><figcaption>Símbolo</figcaption></figure>
        </div>
      </section>
      <section className="guide-section" aria-labelledby="grafismos">
        <SectionHeading id="grafismos" label="Elementos gráficos">Da toalha ao papel</SectionHeading>
        <div className="motif-grid">
          <figure><div className="motif-sample gingham" /><figcaption>Xadrez italiano</figcaption></figure>
          <figure><div className="motif-sample paper" /><figcaption>Papel artesanal</figcaption></figure>
          <figure><div className="motif-sample motif-frame"><Ornament kind="olive" /></div><figcaption>Ramo e moldura</figcaption></figure>
          <figure><div className="motif-sample"><DecorativeDivider /></div><figcaption>Divisor editorial</figcaption></figure>
        </div>
      </section>
      <ComponentSampler />
    </>
  )
}
