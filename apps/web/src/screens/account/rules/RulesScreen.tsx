import { useRef } from 'react'
import { ListSkeleton } from '../../../components/feedback/ListSkeleton'
import { LoadFailure } from '../../../components/feedback/LoadFailure'
import { useRules } from '../../../hooks/rules/useRules'
import { LoadedRules } from './LoadedRules'

type RulesScreenProps = {
  readonly onSessionLost: (notice: string) => void
}

function describeLoadFailure(reason: string, showingEarlierRules: boolean): string {
  const failureText = `Não foi possível carregar as regras. ${reason}`
  return showingEarlierRules ? `${failureText} A lista abaixo pode estar desatualizada.` : failureText
}

export function RulesScreen({ onSessionLost }: RulesScreenProps) {
  const { overview, loadFailureMessage, reloadRules, changeRulesThenReload } = useRules(onSessionLost)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const reloadRulesKeepingFocus = async () => {
    headingRef.current?.focus()
    await reloadRules()
  }

  return (
    <div className="rules-screen">
      <header className="page-heading">
        <h1 ref={headingRef} tabIndex={-1}>
          Regras
        </h1>
        <p className="muted">
          Bloquear mais vale na hora. Bloquear menos, ou remover uma regra, só vale depois da espera de
          segurança da conta, de 24 horas por padrão.
        </p>
      </header>
      <div role="alert" className="live-region">
        {loadFailureMessage && (
          <LoadFailure
            failureMessage={describeLoadFailure(loadFailureMessage, overview !== null)}
            onRetry={reloadRulesKeepingFocus}
          />
        )}
      </div>
      {!overview && !loadFailureMessage && <ListSkeleton loadingText="Carregando suas regras…" />}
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
