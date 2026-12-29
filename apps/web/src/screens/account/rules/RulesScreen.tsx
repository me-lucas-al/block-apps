import { LoadingNotice } from '../../../components/layout/LoadingNotice'
import { useRules } from '../../../hooks/rules/useRules'
import { LoadedRules } from './LoadedRules'
import { RulesLoadFailure } from './RulesLoadFailure'

type RulesScreenProps = {
  readonly onSessionLost: (notice: string) => void
}

export function RulesScreen({ onSessionLost }: RulesScreenProps) {
  const { overview, loadFailureMessage, reloadRules, changeRulesThenReload } = useRules(onSessionLost)

  return (
    <div className="rules-screen">
      <header className="rules-intro">
        <h1>Regras</h1>
        <p>
          Bloquear mais vale na hora. Bloquear menos, ou remover uma regra, só vale depois da espera de
          segurança da conta, de 24 horas por padrão.
        </p>
      </header>
      <div role="alert">
        {loadFailureMessage && (
          <RulesLoadFailure
            message={loadFailureMessage}
            showingEarlierRules={overview !== null}
            onRetry={reloadRules}
          />
        )}
      </div>
      {!overview && !loadFailureMessage && <LoadingNotice />}
      {overview && (
        <LoadedRules
          overview={overview}
          reloadRules={reloadRules}
          changeRulesThenReload={changeRulesThenReload}
        />
      )}
    </div>
  )
}
