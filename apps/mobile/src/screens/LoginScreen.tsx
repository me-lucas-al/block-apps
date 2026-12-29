import { AuthForm } from '../components/auth/AuthForm'
import { EmailField } from '../components/auth/EmailField'
import { Button } from '../components/ui/button/Button'
import { TextField } from '../components/ui/fields/TextField'
import { useLoginFlow } from '../login/useLoginFlow'
import { ConfirmSignUpStep } from './auth/ConfirmSignUpStep'
import { ForgotPasswordStep } from './auth/ForgotPasswordStep'
import { NewPasswordStep } from './auth/NewPasswordStep'
import { TotpStep } from './auth/TotpStep'

export function LoginScreen() {
  const loginFlow = useLoginFlow()
  const { loginStep, email, submitting, returnToLogin } = loginFlow
  const stepExits = { onBack: returnToLogin, onCompleted: returnToLogin }

  if (loginStep.step === 'confirm_signup') return <ConfirmSignUpStep email={email.trim()} {...stepExits} />
  if (loginStep.step === 'new_password') return <NewPasswordStep {...stepExits} />
  if (loginStep.step === 'totp') return <TotpStep {...stepExits} />
  if (loginStep.step === 'forgot_password') return <ForgotPasswordStep initialEmail={email} {...stepExits} />

  return (
    <AuthForm
      title="Entrar"
      explanation="Para criar uma conta, preencha os campos e toque em “Criar conta”."
      submitLabel="Entrar"
      submittingLabel="Aguarde…"
      submitting={submitting}
      error={loginFlow.error}
      onSubmit={() => void loginFlow.submitLoginForm()}
      secondaryActions={
        <>
          <Button
            label="Entrar com Google"
            variant="secondary"
            disabled={submitting}
            onPress={() => void loginFlow.startGoogleSignIn()}
          />
          <Button
            label="Criar conta"
            variant="secondary"
            disabled={submitting}
            onPress={() => void loginFlow.startAccountSignUp()}
          />
          <Button
            label="Esqueci a senha"
            variant="secondary"
            disabled={submitting}
            onPress={loginFlow.openPasswordReset}
          />
        </>
      }
    >
      <EmailField email={email} onEmailChange={loginFlow.setEmail} />
      <TextField
        label="Senha"
        secureTextEntry
        autoComplete="current-password"
        textContentType="password"
        value={loginFlow.password}
        onChangeText={loginFlow.setPassword}
        onSubmitEditing={() => void loginFlow.submitLoginForm()}
      />
    </AuthForm>
  )
}
