import type { TimeWindow } from '@block-apps/core'
import { WeekStrips } from '../../schedule/WeekStrips'

type WeekPreviewProps = {
  readonly windows: readonly TimeWindow[]
}

export function WeekPreview({ windows }: WeekPreviewProps) {
  return (
    <figure className="week-preview" aria-hidden="true">
      <figcaption className="field__label">Como fica a semana</figcaption>
      <WeekStrips windows={windows} />
      <p className="field__hint">Em amarelo, o que fica liberado. O resto fica bloqueado.</p>
    </figure>
  )
}
