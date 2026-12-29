import { useEffect, useRef, useState } from 'react'
import { describeGoogleSignInFailure } from '../login/google/describeGoogleSignInFailure'
import { useServices } from '../services/ServicesContext'

export function useGoogleSignInCompletion(): string | null {
  const { completeGoogleSignIn } = useServices()
  const completionStarted = useRef(false)
  const [failureMessage, setFailureMessage] = useState<string | null>(null)

  useEffect(() => {
    if (completionStarted.current) return
    completionStarted.current = true
    completeGoogleSignIn
      .completeGoogleSignIn(window.location.href)
      .catch((failure: unknown) => setFailureMessage(describeGoogleSignInFailure(failure)))
  }, [completeGoogleSignIn])

  return failureMessage
}
