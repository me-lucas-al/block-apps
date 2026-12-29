import { LoadingNotice } from '../../../components/layout/LoadingNotice'
import { PageLink } from '../../../components/layout/PageLink'
import { useGoogleSignInCompletion } from '../../../hooks/useGoogleSignInCompletion'
import { PATHS } from '../../../routing/routes'

export function GoogleCallbackScreen() {
  const failureMessage = useGoogleSignInCompletion()

  if (!failureMessage) return <LoadingNotice />
  return (
    <div className="access">
      <h1>O login com o Google não terminou</h1>
      <p role="alert">{failureMessage}</p>
      <PageLink path={PATHS.signIn} className="button">
        Voltar para entrar
      </PageLink>
    </div>
  )
}
