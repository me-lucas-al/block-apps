import { useEffect } from 'react'
import { LoadingNotice } from '../../components/layout/LoadingNotice'
import { useSessionEndNotice } from '../../hooks/session/useSessionEndNotice'
import { useSessionEmail } from '../../hooks/useSessionEmail'
import { findAccountRedirect } from '../../routing/findAccountRedirect'
import { replacePath } from '../../routing/navigation'
import { type AccountRouteName, isSignedInRoute } from '../../routing/routes'
import { AccessScreen } from '../access/AccessScreen'
import { GoogleCallbackScreen } from '../access/google/callback/GoogleCallbackScreen'
import { SessionEndNotice } from '../access/SessionEndNotice'
import { SignedInLayout } from './SignedInLayout'
import { SignedInScreen } from './SignedInScreen'

type AccountRoutesProps = {
  readonly routeName: AccountRouteName
}

export function AccountRoutes({ routeName }: AccountRoutesProps) {
  const { email, loading } = useSessionEmail()
  const { sessionEndNotice, announceSessionEnd } = useSessionEndNotice(email)
  const redirectPath = loading ? null : findAccountRedirect(routeName, email !== null)

  useEffect(() => {
    if (redirectPath) replacePath(redirectPath)
  }, [redirectPath])

  if (loading || redirectPath) return <LoadingNotice />
  if (routeName === 'googleCallback') return <GoogleCallbackScreen />
  if (!email || !isSignedInRoute(routeName)) {
    return (
      <>
        <SessionEndNotice notice={sessionEndNotice} />
        <AccessScreen creatingAccount={routeName === 'signUp'} />
      </>
    )
  }

  return (
    <SignedInLayout email={email} routeName={routeName}>
      <SignedInScreen routeName={routeName} email={email} onSessionLost={announceSessionEnd} />
    </SignedInLayout>
  )
}
