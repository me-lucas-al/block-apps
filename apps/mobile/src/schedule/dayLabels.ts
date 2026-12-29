import type { DayOfWeek } from '@block-apps/core'

type DayLabel = {
  readonly day: DayOfWeek
  readonly shortName: string
  readonly fullName: string
}

export const DAY_LABELS: readonly DayLabel[] = [
  { day: 0, shortName: 'Dom', fullName: 'Domingo' },
  { day: 1, shortName: 'Seg', fullName: 'Segunda-feira' },
  { day: 2, shortName: 'Ter', fullName: 'Terça-feira' },
  { day: 3, shortName: 'Qua', fullName: 'Quarta-feira' },
  { day: 4, shortName: 'Qui', fullName: 'Quinta-feira' },
  { day: 5, shortName: 'Sex', fullName: 'Sexta-feira' },
  { day: 6, shortName: 'Sáb', fullName: 'Sábado' },
]
