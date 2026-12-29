import type { DisclosureConsentStore } from '../ports/disclosure/DisclosureConsentStore'
import type { DisclosedProtectionCheck } from '../ports/protection/ProtectionPort'

export class AcceptDisclosureUseCase {
  constructor(private readonly consentStore: Pick<DisclosureConsentStore, 'saveAcceptedVersion'>) {}

  async acceptDisclosure(check: DisclosedProtectionCheck): Promise<void> {
    await this.consentStore.saveAcceptedVersion(check.disclosure.version)
    if (check.active) return
    await check.performAction()
  }
}
