import type { ReactNode } from 'react'
import { Modal } from 'react-native'
import { useDisclosureConsent } from '../../hooks/disclosure/useDisclosureConsent'
import { DisclosureScreen } from '../../screens/DisclosureScreen'
import { useServices } from '../../services/ServicesContext'
import { OpenDisclosureContext } from './OpenDisclosureContext'

type DisclosureGateProps = {
  children: ReactNode
}

export function DisclosureGate({ children }: DisclosureGateProps) {
  const { disclosureUseCases } = useServices()
  const consent = useDisclosureConsent(disclosureUseCases)

  return (
    <OpenDisclosureContext.Provider value={consent.openDisclosure}>
      {children}
      {consent.disclosedCheck && (
        <Modal visible animationType="slide" onRequestClose={consent.declineDisclosure}>
          <DisclosureScreen
            disclosure={consent.disclosedCheck.disclosure}
            accepting={consent.accepting}
            failure={consent.consentFailure}
            onAccept={() => void consent.acceptDisclosure()}
            onDecline={consent.declineDisclosure}
          />
        </Modal>
      )}
    </OpenDisclosureContext.Provider>
  )
}
