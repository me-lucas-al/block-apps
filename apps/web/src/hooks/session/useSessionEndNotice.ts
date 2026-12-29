import { useEffect, useState } from 'react'

export function useSessionEndNotice(email: string | null) {
  const [sessionEndNotice, announceSessionEnd] = useState<string | null>(null)

  useEffect(() => {
    if (email) announceSessionEnd(null)
  }, [email])

  return { sessionEndNotice, announceSessionEnd }
}
