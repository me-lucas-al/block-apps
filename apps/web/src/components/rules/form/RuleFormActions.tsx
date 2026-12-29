import { FormErrorMessage } from '../../forms/FormErrorMessage'
import { SubmitButton } from '../../forms/SubmitButton'

type RuleFormActionsProps = {
  readonly submitLabel: string
  readonly submittingLabel: string
  readonly submitting: boolean
  readonly errorMessage: string | null
  readonly onCancel: () => void
}

export function RuleFormActions(props: RuleFormActionsProps) {
  return (
    <>
      <FormErrorMessage errorMessage={props.errorMessage} />
      <div className="dialog__actions">
        <SubmitButton
          label={props.submitLabel}
          submittingLabel={props.submittingLabel}
          submitting={props.submitting}
        />
        <button
          type="button"
          className="button button--quiet"
          aria-disabled={props.submitting}
          onClick={() => !props.submitting && props.onCancel()}
        >
          Cancelar
        </button>
      </div>
    </>
  )
}
