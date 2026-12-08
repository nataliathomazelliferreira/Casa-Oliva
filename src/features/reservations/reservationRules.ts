export const reservationRules = {
  daysAhead: 60,
  minGuests: 1,
  maxGuests: 6,
  defaultGuests: 2,
  periods: [
    { title: 'Almoço', times: ['12:00', '12:30', '13:00', '13:30', '14:00'] },
    { title: 'Jantar', times: ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'] },
  ],
} as const

export type TimeSlot = typeof reservationRules.periods[number]['times'][number]
export type ReservationStep = 'table' | 'time' | 'review' | 'success'
export type ReservationDraft = { date: Date | null; guests: number; time: TimeSlot | null }
export type ReservationDetails = { date: Date; guests: number; time: TimeSlot }
export type ValidationResult = { field: 'date' | 'guests' | 'time'; message: string }

export const fullDate = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'full' })
export const monthName = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' })

// Local civil dates at noon avoid UTC conversion and DST transitions at midnight.
export function localDay(date: Date, offset = 0) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset, 12)
}

export function firstOfMonth(date: Date, offset = 0) {
  return new Date(date.getFullYear(), date.getMonth() + offset, 1, 12)
}

export function isDateAllowed(date: Date, now: Date) {
  return date >= localDay(now) && date <= localDay(now, reservationRules.daysAhead)
}

export function slotStatus(date: Date, guests: number, time: TimeSlot, now: Date) {
  const minutes = Number(time.slice(0, 2)) * 60 + Number(time.slice(3))
  const appointment = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 0, minutes)
  if (appointment <= now) return 'passed'

  return (date.getDate() + date.getMonth() + guests + minutes / 30) % 5 === 0
    ? 'unavailable'
    : 'available'
}

export function validateTable(draft: ReservationDraft, now: Date): ValidationResult | null {
  if (!draft.date) return { field: 'date', message: 'Escolha uma data para continuar.' }
  if (!isDateAllowed(draft.date, now)) {
    return { field: 'date', message: 'Escolha uma data entre hoje e os próximos 60 dias.' }
  }

  const { minGuests, maxGuests } = reservationRules
  if (!Number.isInteger(draft.guests) || draft.guests < minGuests || draft.guests > maxGuests) {
    return { field: 'guests', message: 'Escolha de 1 a 6 pessoas.' }
  }
  return null
}
