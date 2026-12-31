import type { ReactNode } from 'react'
import { RuleProtectionPromptDialog } from '../../components/rules/protection/RuleProtectionPromptDialog'
import { useSignOut } from '../../hooks/useSignOut'
import type { SignedInRouteName } from '../../routing/routes'
import { AccountNavigation } from './navigation/AccountNavigation'

type SignedInLayoutProps = {
  readonly email: string
  readonly routeName: SignedInRouteName
  readonly children: ReactNode
}

export function SignedInLayout({ email, routeName, children }: SignedInLayoutProps) {
  const signOut = useSignOut()

  return (
    <div className="account">
      <div className="account__side">
        <AccountNavigation currentRouteName={routeName} />
        <div className="account__identity">
          <p className="muted">
            <span className="visually-hidden">Você entrou como </span>
            <span title={email}>{email}</span>
          </p>
          <button type="button" className="button button--quiet" onClick={() => void signOut()}>
            Sair
          </button>
        </div>
      </div>
      <div className="account__page">{children}</div>
      <RuleProtectionPromptDialog />
    </div>
  )
}
