import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> & {
  readonly label: string
  readonly hint?: string
  readonly onTextChange?: (text: string) => void
}

export function TextField({ label, hint, onTextChange, className = '', ...inputProps }: TextFieldProps) {
  const inputId = useId()
  const hintId = useId()

  return (
    <div className="field">
      <label className="field__label" htmlFor={inputId}>{label}</label>
      <input
        {...inputProps}
        id={inputId}
        className={`input ${className}`}
        aria-describedby={hint ? hintId : undefined}
        onChange={(event) => onTextChange?.(event.target.value)}
      />
      {hint && <span id={hintId} className="field__hint">{hint}</span>}
    </div>
  )
}
