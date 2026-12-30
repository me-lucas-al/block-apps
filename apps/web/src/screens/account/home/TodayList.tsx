import { RuleTile } from '../../../components/rules/state/RuleTile'
import { TodayStrip } from '../../../components/rules/state/TodayStrip'
import type { ListedRule } from './summary/buildAccountSummary'

const HOUR_MARKS = ['0h', '6h', '12h', '18h', '24h']

type TodayListProps = {
  readonly listedRules: readonly ListedRule[]
  readonly now: Date
}

export function TodayList({ listedRules, now }: TodayListProps) {
  return (
    <section className="card today" aria-label="Hoje">
      <ul className="stack">
        {listedRules.map(({ rule, name, state, iphoneOnly }) => (
          <li key={rule.id} className="today__row">
            <div className="rule__identity">
              <RuleTile state={state} />
              <p>
                <strong>{name}</strong>
                <span className="muted">
                  {state.summary}
                  {iphoneOnly && ', no iPhone'}
                </span>
              </p>
            </div>
            <TodayStrip windows={rule.mode === 'always' ? [] : rule.windows} now={now} markNow />
          </li>
        ))}
      </ul>
      <div className="today__hours" aria-hidden="true">
        {HOUR_MARKS.map((hourMark) => (
          <span key={hourMark}>{hourMark}</span>
        ))}
      </div>
    </section>
  )
}
