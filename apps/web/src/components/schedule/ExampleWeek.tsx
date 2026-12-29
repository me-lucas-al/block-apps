import { isBlockedNow } from '@block-apps/core'
import { useCurrentTime } from '../../hooks/useCurrentTime'
import { EXAMPLE_RULE } from './exampleRule'
import { WeekStrips } from './WeekStrips'

const SCHEDULE_DESCRIPTION =
  'Semana de exemplo para o Instagram: liberado de segunda a sexta das 12h às 13h e das 19h às 21h, sábado e domingo das 10h às 14h, bloqueado no resto do tempo.'

export function ExampleWeek() {
  const now = useCurrentTime()
  const blockedNow = isBlockedNow(EXAMPLE_RULE, now)
  const clockText = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

  return (
    <figure className="example-week">
      <figcaption className="example-week__caption">
        <span>
          <strong>Instagram</strong> em uma semana de exemplo
        </span>
        <span className={blockedNow ? 'badge' : 'badge badge--opening'}>
          {clockText}: {blockedNow ? 'bloqueado' : 'liberado'}
        </span>
      </figcaption>
      <div role="img" aria-label={SCHEDULE_DESCRIPTION}>
        <WeekStrips windows={EXAMPLE_RULE.windows} markedMoment={now} />
      </div>
    </figure>
  )
}
