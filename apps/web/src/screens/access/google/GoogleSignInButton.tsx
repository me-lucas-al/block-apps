import { useState } from 'react'
import { FormErrorMessage } from '../../../components/forms/FormErrorMessage'
import { GOOGLE_START_FAILURE } from '../../../login/google/describeGoogleSignInFailure'
import { useServices } from '../../../services/ServicesContext'

export function GoogleSignInButton() {
  const { googleSignInAvailable, startGoogleSignIn } = useServices()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  if (!googleSignInAvailable) return null

  const openGoogleSignIn = async () => {
    setErrorMessage(null)
    try {
      await startGoogleSignIn.startGoogleSignIn()
    } catch {
      setErrorMessage(GOOGLE_START_FAILURE)
    }
  }

  return (
    <>
      <p className="access__divider muted">ou</p>
      <button type="button" className="button button--quiet" onClick={() => void openGoogleSignIn()}>
        Entrar com o Google
      </button>
      <FormErrorMessage errorMessage={errorMessage} />
    </>
  )
}
