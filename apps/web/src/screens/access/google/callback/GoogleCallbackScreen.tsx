import { useId } from 'react'
import { FormHeading } from '../../../../components/forms/FormHeading'
import { PageLink } from '../../../../components/layout/PageLink'
import { useGoogleSignInCompletion } from '../../../../hooks/useGoogleSignInCompletion'
import { PATHS } from '../../../../routing/routes'
import { useServices } from '../../../../services/ServicesContext'
import { GoogleSignInButton } from '../GoogleSignInButton'
import { GoogleSignInProgress } from './GoogleSignInProgress'

export function GoogleCallbackScreen() {
  const { googleSignInAvailable } = useServices()
  const signInFailure = useGoogleSignInCompletion()
  const explanationId = useId()

  if (!signInFailure) return <GoogleSignInProgress />
  return (
    <div className="access card stack">
      <FormHeading title={signInFailure.title} descriptionId={explanationId} />
      <p id={explanationId}>{signInFailure.explanation}</p>
      {googleSignInAvailable && (
        <GoogleSignInButton className="button">{signInFailure.retryLabel}</GoogleSignInButton>
      )}
      <PageLink path={PATHS.signIn} className="button button--quiet">
        Entrar com e-mail
      </PageLink>
    </div>
  )
}
