import { useState } from 'react'
import { RequestResetCodeForm } from './RequestResetCodeForm'
import { SaveNewPasswordForm } from './SaveNewPasswordForm'

type ResetPasswordScreenProps = {
  readonly initialEmail: string
  readonly onPasswordReset: () => void
  readonly onReturnToLogin: () => void
}

export function ResetPasswordScreen(props: ResetPasswordScreenProps) {
  const [codeRecipient, setCodeRecipient] = useState<string | null>(null)

  if (codeRecipient === null) {
    return (
      <RequestResetCodeForm
        initialEmail={props.initialEmail}
        onCodeSent={setCodeRecipient}
        onReturnToLogin={props.onReturnToLogin}
      />
    )
  }
  return (
    <SaveNewPasswordForm
      email={codeRecipient}
      onPasswordReset={props.onPasswordReset}
      onReturnToLogin={props.onReturnToLogin}
    />
  )
}
