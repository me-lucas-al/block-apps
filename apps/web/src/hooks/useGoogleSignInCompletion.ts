import { useEffect, useRef, useState } from 'react'
import {
  describeGoogleSignInFailure,
  type GoogleSignInFailure,
} from '../login/google/describeGoogleSignInFailure'
import { replacePath } from '../routing/navigation'
import { PATHS } from '../routing/routes'
import { useServices } from '../services/ServicesContext'

export function useGoogleSignInCompletion(): GoogleSignInFailure | null {
  const { completeGoogleSignIn } = useServices()
  const completionStarted = useRef(false)
  const [signInFailure, setSignInFailure] = useState<GoogleSignInFailure | null>(null)

  useEffect(() => {
    if (completionStarted.current) return
    completionStarted.current = true
    const callbackUrl = window.location.href
    replacePath(PATHS.googleCallback)
    completeGoogleSignIn
      .completeGoogleSignIn(callbackUrl)
      .catch((failure: unknown) => setSignInFailure(describeGoogleSignInFailure(failure)))
  }, [completeGoogleSignIn])

  return signInFailure
}
