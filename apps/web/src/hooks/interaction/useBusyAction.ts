import { useRef, useState } from 'react'

export function useBusyAction() {
  const [busy, setBusy] = useState(false)
  const actionInProgress = useRef(false)

  const startUnlessBusy = async (action: () => Promise<void>) => {
    if (actionInProgress.current) return
    actionInProgress.current = true
    setBusy(true)
    try {
      await action()
    } finally {
      actionInProgress.current = false
      setBusy(false)
    }
  }

  return { busy, startUnlessBusy }
}
