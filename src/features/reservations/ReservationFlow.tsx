import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CalendarDays, Check, Clock3, Users } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Button } from '../../components/ui/Button'
import { Eyebrow } from '../../components/ui/Eyebrow'
import { editorialEase, motionDuration } from '../../lib/motion'
import { ReservationCalendar } from './ReservationCalendar'
import { fullDate, reservationRules, slotStatus, validateTable } from './reservationRules'
import type { ReservationDetails, ReservationDraft, ReservationStep, TimeSlot, ValidationResult } from './reservationRules'

const steps = [
  { id: 'table', title: 'Sua mesa' },
  { id: 'time', title: 'Horário' },
  { id: 'review', title: 'Confirmação' },
] as const

const initialDraft: ReservationDraft = { date: null, guests: reservationRules.defaultGuests, time: null }

function ReservationSummary({ date, time, guests }: ReservationDetails) {
  return (
    <dl className="reservation-summary">
      <div><dt><CalendarDays size={18} aria-hidden="true" /> Data</dt><dd>{fullDate.format(date)}</dd></div>
      <div><dt><Clock3 size={18} aria-hidden="true" /> Horário</dt><dd>{time}</dd></div>
      <div><dt><Users size={18} aria-hidden="true" /> Convidados</dt><dd>{guests} {guests === 1 ? 'pessoa' : 'pessoas'}</dd></div>
    </dl>
  )
}

export function ReservationFlow() {
  const [step, setStep] = useState<ReservationStep>('table')
  const [draft, setDraft] = useState(initialDraft)
  const [now, setNow] = useState(() => new Date())
  const [error, setError] = useState<ValidationResult | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const focusHeading = useRef(false)
  const reduced = useReducedMotion()
  const stepIndex = step === 'success' ? steps.length : steps.findIndex(({ id }) => id === step)

  useEffect(() => {
    const updateNow = () => setNow(new Date())
    const timer = window.setInterval(updateNow, 15000)
    window.addEventListener('focus', updateNow)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', updateNow)
    }
  }, [])

  useLayoutEffect(() => {
    if (focusHeading.current) {
      heading.current?.focus()
      focusHeading.current = false
    }
  }, [step])

  function go(next: ReservationStep, issue: ValidationResult | null = null) {
    setError(issue)
    if (next !== step) {
      focusHeading.current = true
      setStep(next)
    }
  }

  function updateTable(date: Date | null, guests: number) {
    const clock = new Date()
    setNow(clock)
    setError(null)
    setDraft(({ time }) => ({
      date, guests,
      time: date && time && slotStatus(date, guests, time, clock) === 'available' ? time : null,
    }))
  }

  function advance(next: 'time' | 'review' | 'success') {
    const clock = new Date()
    setNow(clock)
    const issue = validateTable(draft, clock)
    if (issue) {
      go('table', issue)
      return
    }
    if (next !== 'time' && (!draft.date || !draft.time || slotStatus(draft.date, draft.guests, draft.time, clock) !== 'available')) {
      setDraft({ ...draft, time: null })
      go('time', { field: 'time', message: 'Escolha um horário disponível para continuar. Os horários passados são bloqueados.' })
      return
    }
    go(next)
  }

  function selectTime(time: TimeSlot) {
    const clock = new Date()
    setNow(clock)
    if (!draft.date || slotStatus(draft.date, draft.guests, time, clock) !== 'available') {
      setError({ field: 'time', message: 'Esse horário não está disponível na simulação. Escolha outro horário.' })
      return
    }
    setDraft({ ...draft, time })
    setError(null)
  }

  const selectedDate = draft.date
  const hasSlots = selectedDate && reservationRules.periods.some(({ times }) =>
    times.some((time) => slotStatus(selectedDate, draft.guests, time, now) === 'available'),
  )
  const titles = { table: 'Escolha sua mesa', time: 'Escolha um horário', review: 'Sua experiência à mesa.', success: 'Grazie mille!' }

  return (
    <div className="reservation-form">
      <ol className="reservation-progress" aria-label="Etapas da simulação" role="list">
        {steps.map(({ id, title }, index) => (
          <li key={id} aria-current={step === id ? 'step' : undefined}
            data-complete={index < stepIndex}>
            <span aria-hidden="true">{index < stepIndex ? <Check size={15} /> : `0${index + 1}`}</span>
            {title}
            {index < stepIndex && <span className="sr-only">, concluída</span>}
          </li>
        ))}
      </ol>
      <motion.div key={step} className="reservation-panel"
        initial={reduced ? false : { opacity: .94, y: 6 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : motionDuration.feedback, ease: editorialEase }}>
        <h3 ref={heading} tabIndex={-1} className="type-subtitle reservation-step-heading"
          lang={step === 'success' ? 'it' : undefined}>
          {titles[step]}
        </h3>
        {step === 'table' && (
          <>
            <ReservationCalendar now={now} selected={draft.date} onSelect={(date) => updateTable(date, draft.guests)} />
            <fieldset className="reservation-guests" aria-describedby="guests-help">
              <legend className="reservation-label">Convidados</legend>
              <p className="type-secondary" id="guests-help">Escolha quantas pessoas compartilharão essa experiência à mesa.</p>
              <div className="guest-controls">
                <Users size={20} aria-hidden="true" />
                <Button variant="secondary" aria-label="Diminuir quantidade de convidados"
                  disabled={draft.guests <= reservationRules.minGuests}
                  onClick={() => updateTable(draft.date, draft.guests - 1)}>−</Button>
                <output aria-live="polite">{draft.guests} {draft.guests === 1 ? 'pessoa' : 'pessoas'}</output>
                <Button variant="secondary" aria-label="Aumentar quantidade de convidados"
                  disabled={draft.guests >= reservationRules.maxGuests}
                  onClick={() => updateTable(draft.date, draft.guests + 1)}>+</Button>
              </div>
            </fieldset>
            <div className="reservation-actions"><Button onClick={() => advance('time')}>Escolher horário</Button></div>
          </>
        )}
        {step === 'time' && selectedDate && (
          <>
            <p className="type-secondary">{fullDate.format(selectedDate)} · Horários fictícios</p>
            {reservationRules.periods.map(({ title, times }) => (
              <fieldset key={title}>
                <legend className="reservation-label">{title}</legend>
                <div className="reservation-slots">
                  {times.map((time) => {
                    const status = slotStatus(selectedDate, draft.guests, time, now)
                    return (
                      <Button key={time} variant={draft.time === time && status === 'available' ? 'primary' : 'secondary'}
                        aria-label={status === 'passed' ? `${time}, horário passado` : status === 'unavailable' ? `${time}, indisponível na simulação` : time}
                        aria-pressed={draft.time === time && status === 'available'}
                        disabled={status !== 'available'} onClick={() => selectTime(time)}>
                        {time}
                      </Button>
                    )
                  })}
                </div>
              </fieldset>
            ))}
            <p className="type-secondary">{hasSlots ? 'Horários riscados estão indisponíveis nesta simulação.' : 'Nenhum horário disponível nesta data. Volte e escolha outro dia.'}</p>
            <div className="reservation-actions">
              <Button variant="secondary" onClick={() => go('table')}>Voltar</Button>
              <Button disabled={!hasSlots} onClick={() => advance('review')}>Continuar</Button>
            </div>
          </>
        )}
        {(step === 'review' || step === 'success') && draft.date && draft.time && (
          <>
            <Eyebrow>Casa Oliva · Simulação de reserva</Eyebrow>
            {step === 'review'
              ? <p>Confira os detalhes da sua reserva demonstrativa.</p>
              : <p className="reservation-success" role="status"><Check size={20} aria-hidden="true" /> Sua simulação foi concluída com sucesso.</p>}
            <ReservationSummary date={draft.date} time={draft.time} guests={draft.guests} />
            {step === 'review' ? (
              <div className="reservation-actions">
                <Button variant="secondary" onClick={() => go('time')}>Voltar</Button>
                <Button variant="editorial" onClick={() => go('table')}>Editar data e convidados</Button>
                <Button onClick={() => advance('success')}>Confirmar simulação</Button>
              </div>
            ) : (
              <>
                <p>Esta é uma experiência demonstrativa da Casa Oliva. Nenhuma reserva real foi efetuada e nenhuma informação foi enviada a terceiros.</p>
                <div className="reservation-actions">
                  <Button onClick={() => { setDraft(initialDraft); setNow(new Date()); go('table') }}>Fazer nova simulação</Button>
                  <a className="button button--secondary" href="#cardapio">Voltar ao cardápio</a>
                </div>
              </>
            )}
          </>
        )}
        {error && <p className="reservation-error" role="alert">{error.message}</p>}
      </motion.div>
    </div>
  )
}
