import { useRef } from 'react'
import { ChromeExtensionInstallCard } from '../../../components/extension/ChromeExtensionInstallCard'
import { ListSkeleton } from '../../../components/feedback/ListSkeleton'
import { LoadFailure } from '../../../components/feedback/LoadFailure'
import { PageLink } from '../../../components/layout/PageLink'
import { useOutdatedRulesReload } from '../../../hooks/rules/useOutdatedRulesReload'
import { useRules } from '../../../hooks/rules/useRules'
import { useReportedDevices } from '../../../hooks/session/useReportedDevices'
import { useCurrentTime } from '../../../hooks/useCurrentTime'
import { describeLoadFailure } from '../../../rules/failures/describeLoadFailure'
import { PATHS } from '../../../routing/routes'
import { DeviceWarnings } from './DeviceWarnings'
import { PendingRequests } from './PendingRequests'
import { buildAccountSummary } from './summary/buildAccountSummary'
import { TodayList } from './TodayList'

type AccountHomeScreenProps = {
  readonly onSessionLost: (notice: string) => void
}

export function AccountHomeScreen({ onSessionLost }: AccountHomeScreenProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const { overview, loadFailureMessage, reloadRules } = useRules(onSessionLost)
  const { deviceList, reloadDevices } = useReportedDevices(onSessionLost)
  const now = useCurrentTime()
  useOutdatedRulesReload(overview?.pendingChanges ?? [], now, reloadRules)
  const missingDevice = deviceList.status === 'loaded' && deviceList.devices.length === 0
  const summary = overview && buildAccountSummary(overview.rules, now, missingDevice)

  const reloadKeepingFocus = (reload: () => Promise<void>) => async () => {
    headingRef.current?.focus()
    await reload()
  }

  return (
    <div className="account-home stack">
      <header className="page-heading">
        <h1 ref={headingRef} tabIndex={-1}>
          {summary ? summary.headline : 'Sua conta'}
        </h1>
        <p className="muted">
          As regras valem no app Android e na extensão do navegador. Entre neles com este mesmo login.
        </p>
      </header>
      <div role="alert" className="live-region">
        {loadFailureMessage && (
          <LoadFailure
            failureMessage={describeLoadFailure(loadFailureMessage, overview !== null)}
            onRetry={reloadKeepingFocus(reloadRules)}
          />
        )}
      </div>
      {!overview && !loadFailureMessage && <ListSkeleton loadingText="Carregando suas regras…" />}
      {summary && summary.listedRules.length > 0 && <TodayList listedRules={summary.listedRules} now={now} />}
      {overview && (
        <PendingRequests pendingChanges={overview.pendingChanges} rules={overview.rules} now={now} />
      )}
      {overview?.rules.length === 0 && (
        <PageLink path={PATHS.rules} className="button account-home__start">
          Criar a primeira regra
        </PageLink>
      )}
      <DeviceWarnings deviceList={deviceList} onRetry={reloadKeepingFocus(reloadDevices)} />
      <ChromeExtensionInstallCard />
    </div>
  )
}
