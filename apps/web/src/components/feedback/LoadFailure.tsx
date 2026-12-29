import { useBusyAction } from '../../hooks/interaction/useBusyAction'

type LoadFailureProps = {
  readonly failureMessage: string
  readonly onRetry: () => Promise<void>
}

export function LoadFailure({ failureMessage, onRetry }: LoadFailureProps) {
  const { busy, startUnlessBusy } = useBusyAction()

  return (
    <div className="load-failure">
      <p className="notice notice--danger">{failureMessage}</p>
      <button
        type="button"
        className="button button--quiet"
        aria-disabled={busy}
        aria-busy={busy}
        onClick={() => void startUnlessBusy(onRetry)}
      >
        {busy ? 'Tentando…' : 'Tentar de novo'}
      </button>
    </div>
  )
}
