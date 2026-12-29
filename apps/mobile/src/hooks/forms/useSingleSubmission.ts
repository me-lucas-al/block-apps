import { useCallback, useRef, useState } from 'react'

export function useSingleSubmission() {
  const [submitting, setSubmitting] = useState(false)
  const isSending = useRef(false)

  const submitOnce = useCallback(async (sendForm: () => Promise<void>) => {
    if (isSending.current) return
    isSending.current = true
    setSubmitting(true)
    try {
      await sendForm()
    } finally {
      isSending.current = false
      setSubmitting(false)
    }
  }, [])

  return { submitting, submitOnce }
}
