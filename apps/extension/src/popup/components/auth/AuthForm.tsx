import type { FormEvent, ReactNode } from 'react'
import { ErrorNotice } from '../layout/ErrorNotice'

type AuthFormProps = {
  readonly title: string
  readonly explanation?: ReactNode
  readonly submitLabel: string
  readonly submitting: boolean
  readonly error: string | null
  readonly onSubmit: (event: FormEvent) => Promise<void>
  readonly onCancel?: () => void
  readonly secondaryActions?: ReactNode
  readonly children: ReactNode
}

export function AuthForm(props: AuthFormProps) {
  const { title, explanation, submitLabel, submitting, error, onSubmit, onCancel } = props

  return (
    <form className="stack" onSubmit={onSubmit}>
      <header className="stack stack--tight">
        <h1>{title}</h1>
        {explanation && <p className="muted">{explanation}</p>}
      </header>
      {props.children}
      <ErrorNotice message={error} />
      <button type="submit" className="button" disabled={submitting} aria-busy={submitting}>
        {submitting ? 'Aguarde…' : submitLabel}
      </button>
      {props.secondaryActions}
      {onCancel && (
        <button type="button" className="button button--text" onClick={onCancel}>Voltar ao login</button>
      )}
    </form>
  )
}
