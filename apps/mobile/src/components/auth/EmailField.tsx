import { TextField } from '../ui/fields/TextField'

type EmailFieldProps = {
  readonly email: string
  readonly onEmailChange: (email: string) => void
}

export function EmailField({ email, onEmailChange }: EmailFieldProps) {
  return (
    <TextField
      label="E-mail"
      keyboardType="email-address"
      autoComplete="email"
      textContentType="username"
      autoCorrect={false}
      value={email}
      onChangeText={onEmailChange}
    />
  )
}
