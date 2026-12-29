import type { FormEvent, ReactNode } from 'react'
import { FormErrorMessage } from './FormErrorMessage'
import { FormHeading } from './FormHeading'
import { SubmitButton } from './SubmitButton'

type AccessFormProps = {
  readonly title: string
  readonly introduction?: string
  readonly submitLabel: string
  readonly submittingLabel: string
  readonly submitting: boolean
  readonly errorMessage: string | null
  readonly onSubmit: (event: FormEvent) => void
  readonly children: ReactNode
  readonly secondaryActions?: ReactNode
}

export function AccessForm(props: AccessFormProps) {
  return (
    <form className="stack" onSubmit={props.onSubmit}>
      <header className="stack stack--snug">
        <FormHeading title={props.title} />
        {props.introduction && <p className="muted">{props.introduction}</p>}
      </header>
      {props.children}
      <FormErrorMessage errorMessage={props.errorMessage} />
      <SubmitButton
        label={props.submitLabel}
        submittingLabel={props.submittingLabel}
        submitting={props.submitting}
      />
      {props.secondaryActions}
    </form>
  )
}
