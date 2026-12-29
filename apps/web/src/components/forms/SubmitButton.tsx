type SubmitButtonProps = {
  readonly label: string
  readonly submittingLabel: string
  readonly submitting: boolean
  readonly destructive?: boolean
}

export function SubmitButton(props: SubmitButtonProps) {
  const { label, submittingLabel, submitting, destructive = false } = props

  return (
    <button
      type="submit"
      className={destructive ? 'button button--danger' : 'button'}
      aria-disabled={submitting}
      aria-busy={submitting}
    >
      {submitting ? submittingLabel : label}
    </button>
  )
}
