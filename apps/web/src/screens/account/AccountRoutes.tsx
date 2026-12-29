import { useEffect } from 'react'
import { LoadingNotice } from '../../components/layout/LoadingNotice'
import { useSessionEmail } from '../../hooks/useSessionEmail'
import { useSessionEndNotice } from '../../hooks/session/useSessionEndNotice'
import { findAccountRedirect } from '../../routing/findAccountRedirect'
import { replacePath } from '../../routing/navigation'
import { type AccountRouteName, isSignedInRoute } from '../../routing/routes'
import { AccessScreen } from '../access/AccessScreen'
import { GoogleCallbackScreen } from '../access/google/GoogleCallbackScreen'
import { AccountHomeScreen } from './AccountHomeScreen'
import { RulesScreen } from './rules/RulesScreen'
import { SessionEndNotice } from '../access/SessionEndNotice'
import { SignedInLayout } from './SignedInLayout'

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
      {routeName === 'account' && <AccountHomeScreen />}
      {routeName === 'rules' && <RulesScreen onSessionLost={announceSessionEnd} />}
    </SignedInLayout>
  )
}
