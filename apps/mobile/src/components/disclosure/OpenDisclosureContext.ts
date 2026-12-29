import { createContext, useContext } from 'react'
import type { DisclosedProtectionCheck } from '../../ports/protection/ProtectionPort'

type OpenDisclosure = (check: DisclosedProtectionCheck) => void

export const OpenDisclosureContext = createContext<OpenDisclosure | null>(null)

export function useOpenDisclosure(): OpenDisclosure {
  const openDisclosure = useContext(OpenDisclosureContext)
  if (!openDisclosure) throw new Error('useOpenDisclosure must be used inside DisclosureGate')
  return openDisclosure
}
