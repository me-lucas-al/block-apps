import type { FormEvent, ReactNode } from 'react'
import { FormHeading } from './FormHeading'

type AccessFormProps = {
  readonly title: string
  readonly introduction?: string
  readonly submitLabel: string
  readonly submitting: boolean
  readonly errorMessage: string | null
  readonly onSubmit: (event: FormEvent) => void
  readonly children: ReactNode
  readonly secondaryActions?: ReactNode
}

export function AccessForm(props: AccessFormProps) {
  return (
    <form className="access-form" onSubmit={props.onSubmit}>
      <FormHeading title={props.title} />
      {props.introduction && <p>{props.introduction}</p>}
      {props.children}
      <div role="alert">
        {props.errorMessage && <p className="form-error">{props.errorMessage}</p>}
      </div>
      <button type="submit" className="button" aria-disabled={props.submitting}>
        {props.submitLabel}
      </button>
      {props.secondaryActions}
    </form>
  )
}
