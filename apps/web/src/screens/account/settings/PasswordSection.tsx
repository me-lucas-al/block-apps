import { useGoogleOnlyAccount } from '../../../hooks/session/useGoogleOnlyAccount'
import { ChangePasswordForm } from './ChangePasswordForm'

type PasswordSectionProps = {
  readonly email: string
  readonly onSessionEnded: (notice: string) => void
}

export function PasswordSection({ email, onSessionEnded }: PasswordSectionProps) {
  const googleOnly = useGoogleOnlyAccount(email)

  return (
    <section className="account-block">
      <h2>Senha</h2>
      {googleOnly === true && (
        <p>
          Você entra com o Google, então esta conta não tem senha no Block Apps. Para trocar a senha do
          Google, use as configurações da sua conta Google.
        </p>
      )}
      {googleOnly === false && (
        <ChangePasswordForm key={email} email={email} onSessionEnded={onSessionEnded} />
      )}
    </section>
  )
}
