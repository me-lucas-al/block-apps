import { DeleteAccountSection } from './DeleteAccountSection'
import { PasswordSection } from './PasswordSection'

type AccountSettingsScreenProps = {
  readonly email: string
  readonly onSessionLost: (notice: string) => void
}

export function AccountSettingsScreen({ email, onSessionLost }: AccountSettingsScreenProps) {
  return (
    <div className="stack">
      <h1>Configurações</h1>
      <section className="card settings__section">
        <h2>E-mail</h2>
        <p>{email}</p>
      </section>
      <PasswordSection email={email} onSessionLost={onSessionLost} />
      <DeleteAccountSection email={email} onSessionLost={onSessionLost} />
    </div>
  )
}
