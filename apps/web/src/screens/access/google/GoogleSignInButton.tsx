import { useState } from 'react'
import type { ReactNode } from 'react'
import { FormErrorMessage } from '../../../components/forms/FormErrorMessage'
import { GOOGLE_START_FAILURE } from '../../../login/google/describeGoogleSignInFailure'
import { useServices } from '../../../services/ServicesContext'

type GoogleSignInButtonProps = {
  readonly className: string
  readonly children: ReactNode
}

export function GoogleSignInButton({ className, children }: GoogleSignInButtonProps) {
  const { startGoogleSignIn } = useServices()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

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
      <button type="button" className={className} onClick={() => void openGoogleSignIn()}>
        {children}
      </button>
      <FormErrorMessage errorMessage={errorMessage} />
    </>
  )
}
