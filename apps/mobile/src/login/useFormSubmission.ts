import { describeAuthenticationFailure } from '@block-apps/api'
import { useState } from 'react'
import { useSingleSubmission } from '../hooks/forms/useSingleSubmission'

type FailureDescriber = (failure: unknown, fallbackMessage: string) => string

export function useFormSubmission(
  fallbackMessage: string,
  describeSubmissionFailure: FailureDescriber = describeAuthenticationFailure,
) {
  const { submitting, submitOnce } = useSingleSubmission()
  const [error, setError] = useState<string | null>(null)

  const submitForm = (sendForm: () => Promise<void>, failureFallback = fallbackMessage) =>
    submitOnce(async () => {
      setError(null)
      try {
        await sendForm()
      } catch (failure: unknown) {
        setError(describeSubmissionFailure(failure, failureFallback))
      }
    })

  return { submitting, error, setError, submitForm }
}
