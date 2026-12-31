import { useSignOut } from '../../hooks/useSignOut'
import { DeleteAccountSection } from '../account/DeleteAccountSection'
import { RuleProtectionSection } from '../account/rule-protection/RuleProtectionSection'

type AccountMenuProps = {
  readonly email: string
}

export function AccountMenu({ email }: AccountMenuProps) {
  const signOut = useSignOut()

  return (
    <details className="account-menu">
      <summary className="button button--quiet">Conta</summary>
      <div className="account-menu__panel">
        <p>Você entrou como <strong>{email}</strong></p>
        <RuleProtectionSection />
        <button type="button" className="button button--quiet" onClick={() => void signOut()}>
          Sair
        </button>
        <DeleteAccountSection />
      </div>
    </details>
  )
}
