import { useEffect, useState } from 'react'

const REFRESH_INTERVAL_MILLISECONDS = 15_000

export function useCurrentTime(): Date {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const refreshTimer = setInterval(() => setNow(new Date()), REFRESH_INTERVAL_MILLISECONDS)
    return () => clearInterval(refreshTimer)
  }, [])

  return now
}
