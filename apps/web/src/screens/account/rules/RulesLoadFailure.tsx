import { useBusyAction } from '../../../hooks/interaction/useBusyAction'

type RulesLoadFailureProps = {
  readonly message: string
  readonly showingEarlierRules: boolean
  readonly onRetry: () => Promise<void>
}

export function RulesLoadFailure({ message, showingEarlierRules, onRetry }: RulesLoadFailureProps) {
  const { busy, startUnlessBusy } = useBusyAction()

  return (
    <div className="load-failure">
      <p className="form-error">Não foi possível carregar as regras. {message}</p>
      {showingEarlierRules && <p>A lista abaixo pode estar desatualizada.</p>}
      <button
        type="button"
        className="button"
        aria-disabled={busy}
        onClick={() => void startUnlessBusy(onRetry)}
      >
        Tentar de novo
      </button>
    </div>
  )
}
