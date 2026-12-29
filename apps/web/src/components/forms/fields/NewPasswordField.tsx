import { TextField } from './TextField'

const MINIMUM_PASSWORD_LENGTH = 10

type NewPasswordFieldProps = {
  readonly label: string
  readonly password: string
  readonly onPasswordChange: (password: string) => void
}

export function NewPasswordField({ label, password, onPasswordChange }: NewPasswordFieldProps) {
  return (
    <TextField
      label={label}
      hint="10 caracteres ou mais, com maiúscula, minúscula e número."
      type="password"
      required
      minLength={MINIMUM_PASSWORD_LENGTH}
      autoComplete="new-password"
      value={password}
      onTextChange={onPasswordChange}
    />
  )
}
