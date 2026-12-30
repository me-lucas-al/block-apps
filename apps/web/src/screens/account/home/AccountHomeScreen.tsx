import { ListSkeleton } from '../../../components/feedback/ListSkeleton'
import { LoadFailure } from '../../../components/feedback/LoadFailure'
import { PageLink } from '../../../components/layout/PageLink'
import { useOutdatedRulesReload } from '../../../hooks/rules/useOutdatedRulesReload'
import { useRules } from '../../../hooks/rules/useRules'
import { useCurrentTime } from '../../../hooks/useCurrentTime'
import { PATHS } from '../../../routing/routes'
import { AccountOverview } from './AccountOverview'
import { DeviceWarnings } from './DeviceWarnings'

type AccountHomeScreenProps = {
  readonly onSessionLost: (notice: string) => void
}

export function AccountHomeScreen({ onSessionLost }: AccountHomeScreenProps) {
  const { overview, loadFailureMessage, reloadRules } = useRules(onSessionLost)
  const now = useCurrentTime()
  useOutdatedRulesReload(overview?.pendingChanges ?? [], now, reloadRules)

  return (
    <div className="account-home stack">
      {!overview && <h1>Sua conta</h1>}
      <div role="alert" className="live-region">
        {loadFailureMessage && (
          <LoadFailure failureMessage={loadFailureMessage} onRetry={reloadRules} />
        )}
      </div>
      {!overview && !loadFailureMessage && <ListSkeleton loadingText="Carregando suas regras…" />}
      {overview && <AccountOverview overview={overview} now={now} />}
      {overview?.rules.length === 0 && (
        <PageLink path={PATHS.rules} className="button account-home__start">
          Criar a primeira regra
        </PageLink>
      )}
      <DeviceWarnings onSessionLost={onSessionLost} />
    </div>
  )
}
