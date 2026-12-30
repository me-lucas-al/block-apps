import { TextField } from './TextField'

type CodeFieldProps = {
  readonly label: string
  readonly hint?: string
  readonly code: string
  readonly onCodeChange: (code: string) => void
}

export function CodeField({ label, hint, code, onCodeChange }: CodeFieldProps) {
  return (
    <TextField
      label={label}
      hint={hint}
      className="input--code"
      type="text"
      inputMode="numeric"
      required
      autoComplete="one-time-code"
      value={code}
      onTextChange={onCodeChange}
    />
  )
}
