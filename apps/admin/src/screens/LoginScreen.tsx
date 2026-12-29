import { ErrorNotice } from '../components/feedback/ErrorNotice'
import { SubmitButton } from '../components/forms/SubmitButton'
import { TextField } from '../components/forms/TextField'
import { AuthCard } from '../components/layout/AuthCard'
import { useLoginFlow } from '../login/useLoginFlow'
import { MfaSetupScreen } from './MfaSetupScreen'
import { NewPasswordScreen } from './NewPasswordScreen'
import { ResetPasswordScreen } from './ResetPasswordScreen'
import { TotpScreen } from './TotpScreen'

export function LoginScreen() {
  const loginFlow = useLoginFlow()
  const { step, email, returnToLogin } = loginFlow

  if (step.view === 'new_password') return <NewPasswordScreen onCompleted={returnToLogin} onCancel={returnToLogin} />
  if (step.view === 'totp') return <TotpScreen onCompleted={returnToLogin} onCancel={returnToLogin} />
  if (step.view === 'mfa_setup') {
    return <MfaSetupScreen email={email.trim()} secretCode={step.secretCode} onCompleted={returnToLogin} onCancel={returnToLogin} />
  }
  if (step.view === 'reset_password') return <ResetPasswordScreen initialEmail={email} onCompleted={returnToLogin} onCancel={returnToLogin} />

  return (
    <AuthCard title="Entrar no painel" explanation="Área restrita a administradores.">
      <form className="stack" onSubmit={loginFlow.submitLoginForm}>
        <TextField label="E-mail" type="email" required autoComplete="username" value={email} onTextChange={loginFlow.setEmail} />
        <TextField label="Senha" type="password" required autoComplete="current-password" value={loginFlow.password} onTextChange={loginFlow.setPassword} />
        <ErrorNotice message={loginFlow.error} />
        <SubmitButton label="Entrar" submittingLabel="Entrando…" submitting={loginFlow.submitting} />
        <button type="button" className="button button--text" onClick={loginFlow.openPasswordReset}>
          Esqueci a senha
        </button>
      </form>
    </AuthCard>
  )
}
