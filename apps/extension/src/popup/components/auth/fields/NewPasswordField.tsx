import { MINIMUM_PASSWORD_LENGTH } from '../../../login/minimumPasswordLength'
import { TextField } from '../../layout/TextField'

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
      value={password}
      onTextChange={onPasswordChange}
    />
  )
}
