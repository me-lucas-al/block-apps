import { useCallback, useEffect, useState } from 'react'
import { AppState } from 'react-native'
import type { DisclosureUseCases } from '../../disclosure/createDisclosureUseCases'
import { describeAppFailure } from '../../errors/describeAppFailure'
import type { DisclosedProtectionCheck } from '../../ports/protection/ProtectionPort'

export function useDisclosureConsent({ findAwaitingConsent, accept }: DisclosureUseCases) {
  const [disclosedCheck, setDisclosedCheck] = useState<DisclosedProtectionCheck | null>(null)
  const [accepting, setAccepting] = useState(false)
  const [consentFailure, setConsentFailure] = useState<string | null>(null)

  const showDisclosureAwaitingConsent = useCallback(async () => {
    const awaitingCheck = await findAwaitingConsent.findDisclosureAwaitingConsent()
    if (awaitingCheck) setDisclosedCheck(awaitingCheck)
  }, [findAwaitingConsent])

  useEffect(() => {
    void showDisclosureAwaitingConsent()
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') void showDisclosureAwaitingConsent()
    })
    return () => subscription.remove()
  }, [showDisclosureAwaitingConsent])

  const closeDisclosure = () => {
    setConsentFailure(null)
    setDisclosedCheck(null)
  }

  const acceptDisclosure = async () => {
    if (!disclosedCheck) return
    setAccepting(true)
    setConsentFailure(null)
    try {
      await accept.acceptDisclosure(disclosedCheck)
      closeDisclosure()
    } catch (failure: unknown) {
      setConsentFailure(describeAppFailure(failure))
    } finally {
      setAccepting(false)
    }
  }

  return {
    disclosedCheck,
    accepting,
    consentFailure,
    openDisclosure: setDisclosedCheck,
    acceptDisclosure,
    declineDisclosure: closeDisclosure,
  }
}
