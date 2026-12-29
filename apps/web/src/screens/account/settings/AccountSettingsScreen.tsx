import { DeleteAccountSection } from './DeleteAccountSection'
import { PasswordSection } from './PasswordSection'

type AccountSettingsScreenProps = {
  readonly email: string
  readonly onSessionEnded: (notice: string) => void
}

export function AccountSettingsScreen({ email, onSessionEnded }: AccountSettingsScreenProps) {
  return (
    <div className="account-page">
      <h1>Configurações</h1>
      <section className="account-block">
        <h2>E-mail</h2>
        <p className="account-email">{email}</p>
      </section>
      <PasswordSection email={email} onSessionEnded={onSessionEnded} />
      <DeleteAccountSection email={email} onSessionEnded={onSessionEnded} />
    </div>
  )
}
