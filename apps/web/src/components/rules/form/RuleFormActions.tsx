type RuleFormActionsProps = {
  readonly submitLabel: string
  readonly submitting: boolean
  readonly errorMessage: string | null
  readonly onCancel: () => void
}

export function RuleFormActions(props: RuleFormActionsProps) {
  return (
    <>
      <div role="alert">
        {props.errorMessage && <p className="form-error">{props.errorMessage}</p>}
      </div>
      <div className="button-row">
        <button type="submit" className="button" aria-disabled={props.submitting}>
          {props.submitLabel}
        </button>
        <button type="button" className="button button-quiet" onClick={props.onCancel}>
          Voltar sem salvar
        </button>
      </div>
    </>
  )
}
