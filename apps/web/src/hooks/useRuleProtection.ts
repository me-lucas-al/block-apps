import {
  describeApiFailure,
  type RuleProtectionPromptRequest,
  type RuleProtectionStatus,
} from '@block-apps/api'
import { useEffect, useState } from 'react'
import { useServices } from '../services/ServicesContext'

export function useRuleProtectionStatus() {
  const { ruleProtection } = useServices()
  const [status, setStatus] = useState<RuleProtectionStatus | null>(() =>
    ruleProtection.currentStatus(),
  )
  const [loading, setLoading] = useState(status === null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    const unsubscribe = ruleProtection.subscribeStatus((next) => {
      setStatus(next)
      setLoading(false)
    })
    void ruleProtection
      .refreshStatus()
      .then(() => setErrorMessage(null))
      .catch((failure: unknown) => {
        setErrorMessage(describeApiFailure(failure))
        setLoading(false)
      })
    return unsubscribe
  }, [ruleProtection])

  return { status, loading, errorMessage, ruleProtection }
}

export function useRuleProtectionPrompt(): RuleProtectionPromptRequest | null {
  const { ruleProtection } = useServices()
  const [prompt, setPrompt] = useState<RuleProtectionPromptRequest | null>(() =>
    ruleProtection.currentPrompt(),
  )

  useEffect(() => ruleProtection.subscribePrompt(setPrompt), [ruleProtection])
  return prompt
}
