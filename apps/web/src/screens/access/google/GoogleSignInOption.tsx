import { useServices } from '../../../services/ServicesContext'
import { GoogleIcon } from './GoogleIcon'
import { GoogleSignInButton } from './GoogleSignInButton'

export function GoogleSignInOption() {
  const { googleSignInAvailable } = useServices()

  if (!googleSignInAvailable) return null
  return (
    <>
      <GoogleSignInButton className="button button--quiet access__google">
        <GoogleIcon />
        Entrar com o Google
      </GoogleSignInButton>
      <p className="access__divider muted">ou com e-mail</p>
    </>
  )
}
