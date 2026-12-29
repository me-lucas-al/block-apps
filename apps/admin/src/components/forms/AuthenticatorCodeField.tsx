import { TextField } from './TextField'

type AuthenticatorCodeFieldProps = {
  readonly code: string
  readonly onCodeChange: (code: string) => void
}

export function AuthenticatorCodeField({ code, onCodeChange }: AuthenticatorCodeFieldProps) {
  return (
    <TextField
      label="Código de 6 dígitos"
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
