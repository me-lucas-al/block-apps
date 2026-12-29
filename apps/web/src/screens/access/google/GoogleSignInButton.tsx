import { useState } from 'react'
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
      <button type="button" className="button button-quiet" onClick={() => void openGoogleSignIn()}>
        Entrar com o Google
      </button>
      <div role="alert">{errorMessage && <p className="form-error">{errorMessage}</p>}</div>
    </>
  )
}
