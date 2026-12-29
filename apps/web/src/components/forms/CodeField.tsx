import { TextField } from './TextField'

type CodeFieldProps = {
  readonly label: string
  readonly code: string
  readonly onCodeChange: (code: string) => void
}

export function CodeField({ label, code, onCodeChange }: CodeFieldProps) {
  return (
    <TextField
      label={label}
      type="text"
      inputMode="numeric"
      required
      autoComplete="one-time-code"
      value={code}
      onTextChange={onCodeChange}
    />
  )
}
