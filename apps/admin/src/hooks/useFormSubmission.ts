import { useState } from 'react'
import type { FormEvent } from 'react'
import { describeFailure } from '../users/adminErrorMessage'

export function useFormSubmission(
  sendForm: () => Promise<void>,
  describeSubmissionFailure: (failure: unknown) => string = describeFailure,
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
      setError(describeSubmissionFailure(failure))
    } finally {
      setSubmitting(false)
    }
  }

  return { submitting, error, submitForm }
}
