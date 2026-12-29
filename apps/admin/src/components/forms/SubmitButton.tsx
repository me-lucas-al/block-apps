type SubmitButtonProps = {
  readonly label: string
  readonly submittingLabel: string
  readonly submitting: boolean
  readonly disabled?: boolean
}

export function SubmitButton({ label, submittingLabel, submitting, disabled = false }: SubmitButtonProps) {
  return (
    <button type="submit" className="button" disabled={submitting || disabled} aria-busy={submitting}>
      {submitting ? submittingLabel : label}
    </button>
  )
}
