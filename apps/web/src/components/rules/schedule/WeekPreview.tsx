import { type TimeWindow, validateSchedule } from '@block-apps/core'
import { describeRuleSchedule } from '../../../rules/texts/describeRuleSchedule'
import { WeekStrips } from '../../schedule/WeekStrips'

type WeekPreviewProps = {
  readonly windows: readonly TimeWindow[]
}

export function WeekPreview({ windows }: WeekPreviewProps) {
  const completeWindows = windows.filter((window) => !validateSchedule('schedule', [window]))

  return (
    <figure className="week-preview" aria-hidden="true">
      <figcaption className="field__label">Como fica a semana</figcaption>
      {completeWindows.length > 0 && (
        <p className="week-preview__summary">
          {describeRuleSchedule({ mode: 'schedule', windows: completeWindows })}
        </p>
      )}
      <WeekStrips windows={windows} />
      <p className="field__hint">Em âmbar, o que fica liberado. O resto fica bloqueado.</p>
    </figure>
  )
}
