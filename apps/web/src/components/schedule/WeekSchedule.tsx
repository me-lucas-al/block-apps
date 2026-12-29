import { isBlockedNow } from '@block-apps/core'
import { useCurrentTime } from '../../hooks/useCurrentTime'
import { buildWeekSchedule } from './buildWeekSchedule'
import { EXAMPLE_RULE } from './exampleRule'

const EXAMPLE_WEEK = buildWeekSchedule(EXAMPLE_RULE)
const AXIS_HOURS = [0, 6, 12, 18]
const SCHEDULE_DESCRIPTION =
  'Semana de exemplo para o Instagram: liberado de segunda a sexta das 12h às 13h e das 19h às 21h, sábado e domingo das 10h às 14h, bloqueado no resto do tempo.'

export function WeekSchedule() {
  const now = useCurrentTime()
  const blockedNow = isBlockedNow(EXAMPLE_RULE, now)
  const clockText = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

  return (
    <figure className="week">
      <div className="week-grid" role="img" aria-label={SCHEDULE_DESCRIPTION}>
        {EXAMPLE_WEEK.map(({ day, label, blockedHours }) => (
          <div className="week-day" key={day}>
            <span className="week-label">{label}</span>
            {blockedHours.map((blocked, hour) => (
              <span
                key={hour}
                className={blocked ? 'hour' : 'hour hour-open'}
                data-now={day === now.getDay() && hour === now.getHours() ? '' : undefined}
              />
            ))}
          </div>
        ))}
        <div className="week-day week-axis">
          {AXIS_HOURS.map((hour) => (
            <span key={hour}>{hour}h</span>
          ))}
        </div>
      </div>
      <figcaption>
        Exemplo com o Instagram. São {clockText}:{' '}
        <strong>{blockedNow ? 'bloqueado agora' : 'liberado agora'}</strong>.
      </figcaption>
    </figure>
  )
}
