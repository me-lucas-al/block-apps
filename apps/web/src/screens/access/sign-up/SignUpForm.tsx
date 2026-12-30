import { AccessForm } from '../../../components/forms/AccessForm'
import { NewPasswordField } from '../../../components/forms/fields/NewPasswordField'
import { TextField } from '../../../components/forms/fields/TextField'
import { PageLink } from '../../../components/layout/PageLink'
import { useFormSubmission } from '../../../hooks/useFormSubmission'
import { describeAuthFailure } from '../../../login/failures/describeAuthFailure'
import type { Credentials } from '../../../login/useAccessFlow'
import { PATHS } from '../../../routing/routes'
import { GoogleSignInOption } from '../google/GoogleSignInOption'

type SignUpFormProps = {
  readonly credentials: Credentials
  readonly onSignUp: () => Promise<void>
}

function describeSignUpFailure(failure: unknown): string {
  return describeAuthFailure(failure, 'Não foi possível criar a conta. Tente de novo.')
}

export function SignUpForm({ credentials, onSignUp }: SignUpFormProps) {
  const { submitting, errorMessage, submitWith } = useFormSubmission(describeSignUpFailure)

  return (
    <div className="access card stack">
      <AccessForm
        title="Criar conta"
        introduction="A mesma conta vale no app Android, na extensão e aqui."
        submitLabel="Criar conta"
        submittingLabel="Criando conta…"
        submitting={submitting}
        errorMessage={errorMessage}
        onSubmit={submitWith(onSignUp)}
      >
        <p className="field__hint">
          Ao criar a conta, com o Google ou com e-mail, você aceita os{' '}
          <PageLink path={PATHS.terms}>termos de uso</PageLink> e a{' '}
          <PageLink path={PATHS.privacy}>política de privacidade</PageLink>.
        </p>
        <GoogleSignInOption />
        <TextField
          label="E-mail"
          type="email"
          required
          autoComplete="username"
          value={credentials.email}
          onTextChange={credentials.setEmail}
        />
        <NewPasswordField
          label="Senha"
          password={credentials.password}
          onPasswordChange={credentials.setPassword}
        />
      </AccessForm>
      <div className="access__links row">
        <PageLink path={PATHS.signIn} className="button button--text">
          Já tenho conta
        </PageLink>
      </div>
    </div>
  )
}
