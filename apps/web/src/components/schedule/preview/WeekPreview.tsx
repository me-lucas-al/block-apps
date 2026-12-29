import type { TimeWindow } from '@block-apps/core'
import { buildFreeSegments, toDayPercentage } from './buildFreeSegments'

type WeekPreviewProps = {
  readonly windows: readonly TimeWindow[]
}

export function WeekPreview({ windows }: WeekPreviewProps) {
  return (
    <figure className="week-preview" aria-hidden="true">
      {buildFreeSegments(windows).map(({ day, label, segments }) => (
        <div className="preview-day" key={day}>
          <span className="week-label">{label}</span>
          <span className="preview-bar">
            {segments.map(({ startMinute, endMinute }, segmentIndex) => (
              <span
                key={segmentIndex}
                className="preview-free"
                style={{
                  left: toDayPercentage(startMinute),
                  width: toDayPercentage(endMinute - startMinute),
                }}
              />
            ))}
          </span>
        </div>
      ))}
      <figcaption className="field-hint">
        Em amarelo, o que fica liberado. O resto da semana fica bloqueado.
      </figcaption>
    </figure>
  )
}
