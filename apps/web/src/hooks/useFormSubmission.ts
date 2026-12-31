import { isRuleProtectionCancelled } from '@block-apps/api'
import { useState } from 'react'
import type { FormEvent } from 'react'

export function useFormSubmission(describeFailure: (failure: unknown) => string) {
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const submitWith = (sendForm: () => Promise<void>) => async (event: FormEvent) => {
    event.preventDefault()
    if (submitting) return
    setSubmitting(true)
    setErrorMessage(null)
    try {
      await sendForm()
    } catch (failure) {
      if (!isRuleProtectionCancelled(failure)) setErrorMessage(describeFailure(failure))
    } finally {
      setSubmitting(false)
    }
  }

  return { submitting, errorMessage, submitWith }
}
