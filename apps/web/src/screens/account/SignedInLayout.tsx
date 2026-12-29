import type { ReactNode } from 'react'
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
      <div className="account-bar">
        <p>
          Você entrou como <strong>{email}</strong>
        </p>
        <button type="button" className="button button-quiet" onClick={() => void signOut()}>
          Sair
        </button>
        <AccountNavigation currentRouteName={routeName} />
      </div>
      {children}
    </div>
  )
}
