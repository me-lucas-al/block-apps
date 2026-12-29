import type { DayOfWeek } from '@block-apps/core'

type DayLabel = {
  readonly day: DayOfWeek
  readonly label: string
  readonly fullName: string
}

export const DAY_LABELS: readonly DayLabel[] = [
  { day: 0, label: 'Dom', fullName: 'Domingo' },
  { day: 1, label: 'Seg', fullName: 'Segunda-feira' },
  { day: 2, label: 'Ter', fullName: 'Terça-feira' },
  { day: 3, label: 'Qua', fullName: 'Quarta-feira' },
  { day: 4, label: 'Qui', fullName: 'Quinta-feira' },
  { day: 5, label: 'Sex', fullName: 'Sexta-feira' },
  { day: 6, label: 'Sáb', fullName: 'Sábado' },
]
