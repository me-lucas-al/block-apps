import { useEffect } from 'react'
import { LoadingNotice } from '../../components/layout/LoadingNotice'
import { useSessionEmail } from '../../hooks/useSessionEmail'
import { findAccountRedirect } from '../../routing/findAccountRedirect'
import { replacePath } from '../../routing/navigation'
import type { AccountRouteName } from '../../routing/routes'
import { AccessScreen } from '../access/AccessScreen'
import { GoogleCallbackScreen } from '../access/google/GoogleCallbackScreen'
import { AccountHomeScreen } from './AccountHomeScreen'
import { SignedInLayout } from './SignedInLayout'

type AccountRoutesProps = {
  readonly routeName: AccountRouteName
}

export function AccountRoutes({ routeName }: AccountRoutesProps) {
  const { email, loading } = useSessionEmail()
  const redirectPath = loading ? null : findAccountRedirect(routeName, email !== null)

  useEffect(() => {
    if (redirectPath) replacePath(redirectPath)
  }, [redirectPath])

  if (loading || redirectPath) return <LoadingNotice />
  if (routeName === 'googleCallback') return <GoogleCallbackScreen />
  if (!email) return <AccessScreen creatingAccount={routeName === 'signUp'} />

  return (
    <SignedInLayout email={email}>
      <AccountHomeScreen />
    </SignedInLayout>
  )
}
