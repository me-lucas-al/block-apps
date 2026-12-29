import { useEffect, useState } from 'react'

export function useSessionEndNotice(email: string | null) {
  const [sessionEndNotice, setSessionEndNotice] = useState<string | null>(null)

  useEffect(() => {
    if (email) setSessionEndNotice(null)
  }, [email])

  return { sessionEndNotice, showSessionEndNotice: setSessionEndNotice }
}
