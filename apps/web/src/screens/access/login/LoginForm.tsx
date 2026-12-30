import { AccessForm } from '../../../components/forms/AccessForm'
import { TextField } from '../../../components/forms/fields/TextField'
import { PageLink } from '../../../components/layout/PageLink'
import { useFormSubmission } from '../../../hooks/useFormSubmission'
import { describeSignInFailure } from '../../../login/failures/describeSignInFailure'
import type { Credentials } from '../../../login/useAccessFlow'
import { PATHS } from '../../../routing/routes'
import { GoogleSignInOption } from '../google/GoogleSignInOption'

type LoginFormProps = {
  readonly credentials: Credentials
  readonly successNotice: string | null
  readonly blockingNotice: string | null
  readonly onSignIn: () => Promise<void>
  readonly onForgotPassword: () => void
}

export function LoginForm(props: LoginFormProps) {
  const { email, password, setEmail, setPassword } = props.credentials
  const { submitting, errorMessage, submitWith } = useFormSubmission(describeSignInFailure)

  return (
    <div className="access card stack">
      <AccessForm
        title="Entrar"
        submitLabel="Entrar"
        submittingLabel="Entrando…"
        submitting={submitting}
        errorMessage={errorMessage ?? props.blockingNotice}
        onSubmit={submitWith(props.onSignIn)}
      >
        <div role="status" className="live-region">
          {props.successNotice && <p className="notice notice--success">{props.successNotice}</p>}
        </div>
        <GoogleSignInOption />
        <TextField
          label="E-mail"
          type="email"
          required
          autoComplete="username"
          value={email}
          onTextChange={setEmail}
        />
        <TextField
          label="Senha"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onTextChange={setPassword}
        />
      </AccessForm>
      <div className="access__links row">
        <button type="button" className="button button--text" onClick={props.onForgotPassword}>
          Esqueci a senha
        </button>
        <PageLink path={PATHS.signUp} className="button button--text">
          Criar conta
        </PageLink>
      </div>
    </div>
  )
}
