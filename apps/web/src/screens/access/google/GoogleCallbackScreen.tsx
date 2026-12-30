import { FormHeading } from '../../../components/forms/FormHeading'
import { PageLink } from '../../../components/layout/PageLink'
import { useGoogleSignInCompletion } from '../../../hooks/useGoogleSignInCompletion'
import { PATHS } from '../../../routing/routes'
import { GoogleSignInButton } from './GoogleSignInButton'
import { GoogleSignInProgress } from './GoogleSignInProgress'

export function GoogleCallbackScreen() {
  const signInFailure = useGoogleSignInCompletion()

  if (!signInFailure) return <GoogleSignInProgress />
  return (
    <div className="access card stack">
      <FormHeading title={signInFailure.title} />
      <p role="alert">{signInFailure.explanation}</p>
      <GoogleSignInButton className="button">{signInFailure.retryLabel}</GoogleSignInButton>
      <PageLink path={PATHS.signIn} className="button button--quiet">
        Entrar com e-mail
      </PageLink>
    </div>
  )
}
