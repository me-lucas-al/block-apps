import { TextField } from '../ui/fields/TextField'

type CodeFieldProps = {
  readonly label: string
  readonly code: string
  readonly onCodeChange: (code: string) => void
  readonly onSubmit?: () => void
}

export function CodeField({ label, code, onCodeChange, onSubmit }: CodeFieldProps) {
  return (
    <TextField
      label={label}
      keyboardType="number-pad"
      autoComplete="one-time-code"
      textContentType="oneTimeCode"
      maxLength={6}
      value={code}
      onChangeText={onCodeChange}
      onSubmitEditing={onSubmit}
    />
  )
}
