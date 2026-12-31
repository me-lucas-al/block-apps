import { DeleteAccountSection } from './DeleteAccountSection'
import { PasswordSection } from './PasswordSection'
import { ProfilePhotoSection } from './ProfilePhotoSection'
import { RuleProtectionSection } from './rule-protection/RuleProtectionSection'

type AccountSettingsScreenProps = {
  readonly email: string
  readonly onSessionLost: (notice: string) => void
}

export function AccountSettingsScreen({ email, onSessionLost }: AccountSettingsScreenProps) {
  return (
    <div className="stack">
      <h1>Perfil</h1>
      <ProfilePhotoSection email={email} />
      <section className="card settings__section">
        <h2>E-mail</h2>
        <p>{email}</p>
      </section>
      <RuleProtectionSection />
      <PasswordSection email={email} onSessionLost={onSessionLost} />
      <DeleteAccountSection email={email} onSessionLost={onSessionLost} />
    </div>
  )
}
