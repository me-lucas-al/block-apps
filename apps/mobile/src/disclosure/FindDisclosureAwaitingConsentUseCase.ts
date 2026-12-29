import type { DisclosureConsentStore } from '../ports/disclosure/DisclosureConsentStore'
import type { DisclosedProtectionCheck, ProtectionPort } from '../ports/protection/ProtectionPort'
import { isDisclosedCheck } from './isDisclosedCheck'

export class FindDisclosureAwaitingConsentUseCase {
  constructor(
    private readonly protection: Pick<ProtectionPort, 'listChecks'>,
    private readonly consentStore: Pick<DisclosureConsentStore, 'loadAcceptedVersion'>,
  ) {}

  async findDisclosureAwaitingConsent(): Promise<DisclosedProtectionCheck | null> {
    const activeCheck = this.protection
      .listChecks()
      .filter(isDisclosedCheck)
      .find((check) => check.active)
    if (!activeCheck) return null

    const acceptedVersion = await this.loadAcceptedVersionOrNull()
    return acceptedVersion === activeCheck.disclosure.version ? null : activeCheck
  }

  private async loadAcceptedVersionOrNull(): Promise<number | null> {
    try {
      return await this.consentStore.loadAcceptedVersion()
    } catch {
      return null
    }
  }
}
