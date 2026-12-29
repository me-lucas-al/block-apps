import { TextField } from '../../layout/TextField'

type CodeFieldProps = {
  readonly label: string
  readonly code: string
  readonly onCodeChange: (code: string) => void
}

export function CodeField({ label, code, onCodeChange }: CodeFieldProps) {
  return (
    <TextField
      label={label}
      className="input--code"
      type="text"
      inputMode="numeric"
      autoComplete="one-time-code"
      required
      maxLength={6}
      value={code}
      onTextChange={onCodeChange}
    />
  )
}
