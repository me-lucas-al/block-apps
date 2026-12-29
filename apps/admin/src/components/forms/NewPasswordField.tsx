import { MINIMUM_PASSWORD_LENGTH } from '../../users/minimumPasswordLength'
import { TextField } from './TextField'

const PASSWORD_RULES = `Pelo menos ${MINIMUM_PASSWORD_LENGTH} caracteres, com letra maiúscula, minúscula e número.`

type NewPasswordFieldProps = {
  readonly password: string
  readonly onPasswordChange: (password: string) => void
}

export function NewPasswordField({ password, onPasswordChange }: NewPasswordFieldProps) {
  return (
    <TextField
      label="Nova senha"
      hint={PASSWORD_RULES}
      type="password"
      autoComplete="new-password"
      required
      minLength={MINIMUM_PASSWORD_LENGTH}
      maxLength={72}
      value={password}
      onTextChange={onPasswordChange}
    />
  )
}
