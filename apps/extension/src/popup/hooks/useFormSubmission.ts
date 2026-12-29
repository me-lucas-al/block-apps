import { describeAuthenticationFailure } from '@block-apps/api'
import { useState } from 'react'
import type { FormEvent } from 'react'

export function useFormSubmission(
  fallbackMessage: string,
  sendForm: () => Promise<void>,
  describeSubmissionFailure: (failure: unknown, fallbackMessage: string) => string = describeAuthenticationFailure,
) {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submitForm = async (event: FormEvent) => {
    event.preventDefault()
    if (submitting) return
    setError(null)
    setSubmitting(true)
    try {
      await sendForm()
    } catch (failure) {
      setError(describeSubmissionFailure(failure, fallbackMessage))
    } finally {
      setSubmitting(false)
    }
  }

  return { submitting, error, submitForm }
}
