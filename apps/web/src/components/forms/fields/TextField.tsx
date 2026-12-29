import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'onChange'> & {
  readonly label: string
  readonly hint?: string
  readonly onTextChange: (text: string) => void
}

export function TextField({ label, hint, onTextChange, className = '', ...inputAttributes }: TextFieldProps) {
  const inputId = useId()
  const hintId = `${inputId}-hint`

  return (
    <div className="field">
      <label className="field__label" htmlFor={inputId}>
        {label}
      </label>
      <input
        {...inputAttributes}
        id={inputId}
        className={`input ${className}`}
        aria-describedby={hint ? hintId : undefined}
        onChange={(event) => onTextChange(event.target.value)}
      />
      {hint && (
        <p id={hintId} className="field__hint">
          {hint}
        </p>
      )}
    </div>
  )
}
