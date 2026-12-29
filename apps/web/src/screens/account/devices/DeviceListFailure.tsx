type DeviceListFailureProps = {
  readonly failureMessage: string
  readonly onRetry: () => void
}

export function DeviceListFailure({ failureMessage, onRetry }: DeviceListFailureProps) {
  return (
    <div className="account-block">
      <p className="form-error">{failureMessage}</p>
      <button type="button" className="button" onClick={onRetry}>
        Tentar de novo
      </button>
    </div>
  )
}
