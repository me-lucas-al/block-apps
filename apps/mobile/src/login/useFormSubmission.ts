import { describeAuthenticationFailure } from '@block-apps/api'
import { useRef, useState } from 'react'

type FailureDescriber = (failure: unknown, fallbackMessage: string) => string

export function useFormSubmission(
  fallbackMessage: string,
  describeSubmissionFailure: FailureDescriber = describeAuthenticationFailure,
) {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const isSending = useRef(false)

  const submitForm = async (sendForm: () => Promise<void>, failureFallback = fallbackMessage) => {
    if (isSending.current) return
    isSending.current = true
    setError(null)
    setSubmitting(true)
    try {
      await sendForm()
    } catch (failure: unknown) {
      setError(describeSubmissionFailure(failure, failureFallback))
    } finally {
      isSending.current = false
      setSubmitting(false)
    }
  }

  return { submitting, error, setError, submitForm }
}
