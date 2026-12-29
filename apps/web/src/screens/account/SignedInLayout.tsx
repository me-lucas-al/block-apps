import type { ReactNode } from 'react'
import { AccountNavigation } from '../../components/layout/AccountNavigation'
import { useSignOut } from '../../hooks/useSignOut'

type SignedInLayoutProps = {
  readonly email: string
  readonly children: ReactNode
}

export function SignedInLayout({ email, children }: SignedInLayoutProps) {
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
      </div>
      <AccountNavigation />
      {children}
    </div>
  )
}
