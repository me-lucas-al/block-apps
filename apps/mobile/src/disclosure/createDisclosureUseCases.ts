import type { DisclosureConsentStore } from '../ports/disclosure/DisclosureConsentStore'
import type { ProtectionPort } from '../ports/protection/ProtectionPort'
import { AcceptDisclosureUseCase } from './AcceptDisclosureUseCase'
import { FindDisclosureAwaitingConsentUseCase } from './FindDisclosureAwaitingConsentUseCase'

export type DisclosureUseCases = {
  readonly findAwaitingConsent: Pick<
    FindDisclosureAwaitingConsentUseCase,
    'findDisclosureAwaitingConsent'
  >
  readonly accept: Pick<AcceptDisclosureUseCase, 'acceptDisclosure'>
}

export function createDisclosureUseCases(
  protection: Pick<ProtectionPort, 'listChecks'>,
  consentStore: DisclosureConsentStore,
): DisclosureUseCases {
  return {
    findAwaitingConsent: new FindDisclosureAwaitingConsentUseCase(protection, consentStore),
    accept: new AcceptDisclosureUseCase(protection, consentStore),
  }
}
