import { useAccessFlow } from '../../login/useAccessFlow'
import { ConfirmSignUpForm } from './sign-up/ConfirmSignUpForm'
import { LoginForm } from './login/LoginForm'
import { NewPasswordForm } from './login/NewPasswordForm'
import { ResetPasswordScreen } from './password-reset/ResetPasswordScreen'
import { SignUpForm } from './sign-up/SignUpForm'
import { TotpForm } from './login/TotpForm'

type AccessScreenProps = {
  readonly creatingAccount: boolean
  readonly sessionEndNotice: string | null
}

export function AccessScreen({ creatingAccount, sessionEndNotice }: AccessScreenProps) {
  const accessFlow = useAccessFlow(creatingAccount)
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
      blockingNotice={step.notice ?? sessionEndNotice}
      onSignIn={accessFlow.signIn}
      onForgotPassword={accessFlow.openPasswordReset}
    />
  )
}
