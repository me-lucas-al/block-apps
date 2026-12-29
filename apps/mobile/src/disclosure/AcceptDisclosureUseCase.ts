import type { DisclosureConsentStore } from '../ports/disclosure/DisclosureConsentStore'
import type { DisclosedProtectionCheck, ProtectionPort } from '../ports/protection/ProtectionPort'

export class AcceptDisclosureUseCase {
  constructor(
    private readonly protection: Pick<ProtectionPort, 'listChecks'>,
    private readonly consentStore: Pick<DisclosureConsentStore, 'saveAcceptedVersion'>,
  ) {}

  async acceptDisclosure(check: DisclosedProtectionCheck): Promise<void> {
    await this.consentStore.saveAcceptedVersion(check.disclosure.version)
    if (this.isActiveNow(check.id)) return
    await check.performAction()
  }

  private isActiveNow(checkId: string): boolean {
    return this.protection.listChecks().some((check) => check.id === checkId && check.active)
  }
}
