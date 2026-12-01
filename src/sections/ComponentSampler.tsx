import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { Eyebrow } from '../components/ui/Eyebrow'
import { Input, Select, Textarea } from '../components/ui/FormFields'
import { SectionHeading } from '../components/ui/SectionHeading'
import { TextLink } from '../components/ui/TextLink'

export function ComponentSampler() {
  const [activeVariant, setActiveVariant] = useState('')
  const [sample, setSample] = useState('')
  const [showError, setShowError] = useState(false)

  return (
    <section id="componentes" className="guide-section" aria-labelledby="titulo-componentes">
      <SectionHeading id="titulo-componentes" label="Componentes">Botões, links e campos</SectionHeading>
      <div className="editorial-grid">
        <div className="component-examples">
          <Eyebrow>Botões e links</Eyebrow>
          <div className="button-row">
            <Button onClick={() => setActiveVariant('Primário')}>Primário</Button>
            <Button variant="secondary" onClick={() => setActiveVariant('Secundário')}>Secundário</Button>
            <Button disabled>Desabilitado</Button>
          </div>
          <div className="button-dark-sample on-dark">
            <Button variant="light" onClick={() => setActiveVariant('Claro')}>Claro</Button>
          </div>
          <div className="button-row">
            <Button variant="editorial" onClick={() => setActiveVariant('Editorial')}>Botão editorial</Button>
            <TextLink href="#paleta">Rever a paleta <span aria-hidden="true">↗</span></TextLink>
          </div>
          <p className="demo-feedback" role="status">{activeVariant && `Botão acionado · ${activeVariant}`}</p>
        </div>
        <div className="component-examples">
          <Eyebrow>Campos demonstrativos</Eyebrow>
          <Input
            id="ingrediente"
            label="Ingrediente"
            placeholder="Ex.: farinha"
            value={sample}
            onChange={(event) => setSample(event.target.value)}
            hint="Use um termo fictício para testar o campo."
            error={showError && !sample.trim() ? 'Digite um ingrediente para validar o exemplo.' : undefined}
          />
          <Select id="consistencia" label="Tipo de massa" defaultValue="">
            <option value="" disabled>Selecione um tipo</option>
            <option value="longa">Longa</option>
            <option value="curta">Curta</option>
            <option value="recheada">Recheada</option>
          </Select>
          <Textarea id="notas" label="Notas de preparo" rows={3} placeholder="Ex.: abrir a massa à mão" />
          <Button variant="secondary" onClick={() => setShowError(true)}>Validar exemplo</Button>
          <p className="demo-feedback" role="status">{showError && sample.trim() && 'Campo preenchido.'}</p>
        </div>
      </div>
    </section>
  )
}
