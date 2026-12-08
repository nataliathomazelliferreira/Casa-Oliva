import { useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { firstOfMonth, fullDate, isDateAllowed, localDay, monthName, reservationRules } from './reservationRules'

const weekdays = [
  ['Dom', 'Domingo'], ['Seg', 'Segunda-feira'], ['Ter', 'Terça-feira'], ['Qua', 'Quarta-feira'],
  ['Qui', 'Quinta-feira'], ['Sex', 'Sexta-feira'], ['Sáb', 'Sábado'],
]

export function ReservationCalendar({ now, selected, onSelect }: {
  now: Date
  selected: Date | null
  onSelect: (date: Date) => void
}) {
  const [cursor, setCursor] = useState(() => selected ?? localDay(now))
  const today = localDay(now)
  const last = localDay(now, reservationRules.daysAhead)
  const current = cursor < today ? today : cursor > last ? last : cursor
  const month = firstOfMonth(current)
  const grid = useRef<HTMLDivElement>(null)
  const moveFocus = useRef(false)
  const stamp = current.getTime()

  useLayoutEffect(() => {
    if (moveFocus.current) {
      grid.current?.querySelector<HTMLButtonElement>(`[data-day="${stamp}"]`)?.focus()
      moveFocus.current = false
    }
  }, [stamp])

  function switchMonth(offset: number) {
    const target = firstOfMonth(month, offset)
    const edge = firstOfMonth(offset < 0 ? today : last)
    moveFocus.current = target.getTime() === edge.getTime()
    setCursor(target < today ? today : target)
  }

  function handleDayKey(event: KeyboardEvent<HTMLButtonElement>, day: Date) {
    let target: Date
    switch (event.key) {
      case 'ArrowLeft': target = localDay(day, -1); break
      case 'ArrowRight': target = localDay(day, 1); break
      case 'ArrowUp': target = localDay(day, -7); break
      case 'ArrowDown': target = localDay(day, 7); break
      case 'Home': target = localDay(day, -day.getDay()); break
      case 'End': target = localDay(day, 6 - day.getDay()); break
      default: return
    }
    event.preventDefault()
    const next = target < today ? today : target > last ? last : target
    if (next.getTime() !== stamp) {
      moveFocus.current = true
      setCursor(next)
    }
  }

  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()

  return (
    <fieldset className="reservation-calendar">
      <legend className="reservation-label">Data da simulação</legend>
      <div className="calendar-toolbar">
        <button type="button" className="calendar-arrow" aria-label="Mês anterior"
          disabled={month.getTime() === firstOfMonth(today).getTime()} onClick={() => switchMonth(-1)}>
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <p aria-live="polite">{monthName.format(month)}</p>
        <button type="button" className="calendar-arrow" aria-label="Próximo mês"
          disabled={month.getTime() === firstOfMonth(last).getTime()} onClick={() => switchMonth(1)}>
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="calendar-grid" ref={grid}>
        {weekdays.map(([abbreviation, label]) => <abbr key={label} title={label}>{abbreviation}</abbr>)}
        {Array.from({ length: month.getDay() }, (_, index) => <span key={index} aria-hidden="true" />)}
        {Array.from({ length: daysInMonth }, (_, index) => {
          const day = localDay(month, index)
          const value = day.getTime()
          const isToday = value === today.getTime()
          return (
            <button
              key={value}
              type="button"
              data-day={value}
              disabled={!isDateAllowed(day, now)}
              aria-label={fullDate.format(day)}
              aria-current={isToday ? 'date' : undefined}
              aria-pressed={value === selected?.getTime()}
              tabIndex={value === stamp ? 0 : -1}
              onKeyDown={(event) => handleDayKey(event, day)}
              onClick={() => { setCursor(day); onSelect(day) }}
            >
              {day.getDate()}
            </button>
          )
        })}
      </div>
      <p className="type-secondary">Escolha de hoje até {fullDate.format(last)}. Use as setas para navegar pelos dias.</p>
    </fieldset>
  )
}
