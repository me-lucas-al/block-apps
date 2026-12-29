import type { DayOfWeek } from '@block-apps/core'

export type WeekDay = {
  readonly day: DayOfWeek
  readonly label: string
  readonly fullName: string
}

export const DAYS_FROM_MONDAY: readonly WeekDay[] = [
  { day: 1, label: 'seg', fullName: 'segunda' },
  { day: 2, label: 'ter', fullName: 'terça' },
  { day: 3, label: 'qua', fullName: 'quarta' },
  { day: 4, label: 'qui', fullName: 'quinta' },
  { day: 5, label: 'sex', fullName: 'sexta' },
  { day: 6, label: 'sáb', fullName: 'sábado' },
  { day: 0, label: 'dom', fullName: 'domingo' },
]
