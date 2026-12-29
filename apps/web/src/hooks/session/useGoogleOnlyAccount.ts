import { isGoogleOnlyIdToken } from '@block-apps/api'
import { useEffect, useState } from 'react'
import { useServices } from '../../services/ServicesContext'

export function useGoogleOnlyAccount(email: string): boolean | null {
  const { userSession } = useServices()
  const [googleOnly, setGoogleOnly] = useState<boolean | null>(null)

  useEffect(() => {
    let isStillMounted = true
    void userSession.currentIdToken().then((idToken) => {
      if (isStillMounted) setGoogleOnly(idToken !== null && isGoogleOnlyIdToken(idToken))
    })
    return () => {
      isStillMounted = false
    }
  }, [userSession, email])

  return googleOnly
}
