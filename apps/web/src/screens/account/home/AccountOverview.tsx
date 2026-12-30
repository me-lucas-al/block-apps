import type { RulesOverview } from '../../../rules/overview/LoadRulesOverviewUseCase'
import { buildAccountSummary } from './buildAccountSummary'
import { PendingRequests } from './PendingRequests'
import { TodayList } from './TodayList'

type AccountOverviewProps = {
  readonly overview: RulesOverview
  readonly now: Date
}

export function AccountOverview({ overview, now }: AccountOverviewProps) {
  const { headline, listedRules } = buildAccountSummary(overview.rules, now)

  return (
    <>
      <h1>{headline}</h1>
      {listedRules.length > 0 && <TodayList listedRules={listedRules} now={now} />}
      <PendingRequests pendingChanges={overview.pendingChanges} listedRules={listedRules} now={now} />
    </>
  )
}
