import { useAccessFlow } from '../../login/useAccessFlow'
import { ConfirmSignUpForm } from './ConfirmSignUpForm'
import { LoginForm } from './LoginForm'
import { NewPasswordForm } from './NewPasswordForm'
import { ResetPasswordScreen } from './ResetPasswordScreen'
import { SignUpForm } from './SignUpForm'
import { TotpForm } from './TotpForm'

type AccessScreenProps = {
  readonly creatingAccount: boolean
}

export function AccessScreen({ creatingAccount }: AccessScreenProps) {
  const accessFlow = useAccessFlow()
  const { step, credentials, returnToLogin } = accessFlow

  if (step.view === 'confirm_signup') {
    return (
      <ConfirmSignUpForm
        email={credentials.email.trim()}
        onConfirmed={accessFlow.returnToLoginAfterConfirmation}
        onReturnToLogin={returnToLogin}
      />
    )
  }
  if (step.view === 'new_password') return <NewPasswordForm onReturnToLogin={returnToLogin} />
  if (step.view === 'totp') return <TotpForm onReturnToLogin={returnToLogin} />
  if (step.view === 'forgot_password') {
    return (
      <ResetPasswordScreen
        initialEmail={credentials.email}
        onPasswordReset={accessFlow.returnToLoginAfterPasswordReset}
        onReturnToLogin={returnToLogin}
      />
    )
  }
  if (creatingAccount) return <SignUpForm credentials={credentials} onSignUp={accessFlow.signUp} />

  return (
    <LoginForm
      credentials={credentials}
      successNotice={accessFlow.successNotice}
      blockingNotice={step.notice}
      onSignIn={accessFlow.signIn}
      onForgotPassword={accessFlow.openPasswordReset}
    />
  )
}
