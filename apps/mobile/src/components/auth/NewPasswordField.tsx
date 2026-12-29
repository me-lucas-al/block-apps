import { TextField } from '../ui/fields/TextField'

const PASSWORD_RULES = 'Pelo menos 10 caracteres, com letra maiúscula, minúscula e número.'

type NewPasswordFieldProps = {
  readonly password: string
  readonly onPasswordChange: (password: string) => void
  readonly onSubmit: () => void
}

export function NewPasswordField({ password, onPasswordChange, onSubmit }: NewPasswordFieldProps) {
  return (
    <TextField
      label="Nova senha"
      hint={PASSWORD_RULES}
      secureTextEntry
      autoComplete="new-password"
      textContentType="newPassword"
      value={password}
      onChangeText={onPasswordChange}
      onSubmitEditing={onSubmit}
    />
  )
}
