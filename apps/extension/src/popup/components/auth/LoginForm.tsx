import type { MouseEvent } from 'react'
import { useLoginFlow } from '../../login/useLoginFlow'
import { TextField } from '../layout/TextField'
import { AuthForm } from './AuthForm'
import { ConfirmSignUpForm } from './ConfirmSignUpForm'
import { ForgotPasswordForm } from './ForgotPasswordForm'
import { NewPasswordForm } from './NewPasswordForm'
import { TotpForm } from './TotpForm'

export function LoginForm() {
  const loginFlow = useLoginFlow()
  const { step, email, password, submitting, returnToLogin } = loginFlow

  if (step.view === 'confirm_signup') {
    return <ConfirmSignUpForm email={email} onConfirmed={returnToLogin} onCancel={returnToLogin} />
  }
  if (step.view === 'new_password') return <NewPasswordForm onCompleted={returnToLogin} onCancel={returnToLogin} />
  if (step.view === 'totp') return <TotpForm onCompleted={returnToLogin} onCancel={returnToLogin} />
  if (step.view === 'forgot_password') {
    return <ForgotPasswordForm initialEmail={email} onCancel={returnToLogin} onCompleted={returnToLogin} />
  }

  const signUpWithFilledFields = (event: MouseEvent<HTMLButtonElement>) => {
    if (!event.currentTarget.form?.reportValidity()) return
    void loginFlow.startAccountSignUp()
  }

  return (
    <AuthForm
      title="Entrar"
      explanation="Para criar uma conta, preencha os campos e escolha “Criar conta”."
      submitLabel="Entrar"
      submitting={submitting}
      error={loginFlow.error}
      onSubmit={loginFlow.submitLoginForm}
      secondaryActions={
        <>
          <button type="button" className="button button--quiet" disabled={submitting} onClick={() => void loginFlow.startGoogleSignIn()}>
            Entrar com Google
          </button>
          <div className="popup__sign-in">
            <button type="button" className="button button--text" disabled={submitting} onClick={signUpWithFilledFields}>Criar conta</button>
            <button type="button" className="button button--text" onClick={loginFlow.openPasswordReset}>Esqueci a senha</button>
          </div>
        </>
      }
    >
      <TextField label="E-mail" type="email" autoComplete="username" required value={email} onTextChange={loginFlow.setEmail} />
      <TextField label="Senha" type="password" autoComplete="current-password" required minLength={6} value={password} onTextChange={loginFlow.setPassword} />
    </AuthForm>
  )
}
