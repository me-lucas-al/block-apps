import { ChangePasswordForm } from '../components/account/ChangePasswordForm'
import { DisplayNameForm } from '../components/account/DisplayNameForm'
import type { MyProfile } from '../ports/ProfileGateway'

type MyAccountScreenProps = {
  profile: MyProfile
  onChanged: () => Promise<void>
}

export function MyAccountScreen({ profile, onChanged }: MyAccountScreenProps) {
  return (
    <section className="stack">
      <header className="stack stack--tight">
        <h1>Minha conta</h1>
        <p className="muted">{profile.email}</p>
      </header>
      <div className="account-cards">
        <DisplayNameForm initialName={profile.displayName ?? ''} onSaved={onChanged} />
        <ChangePasswordForm />
      </div>
    </section>
  )
}
