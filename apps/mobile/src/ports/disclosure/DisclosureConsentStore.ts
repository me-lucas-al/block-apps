export interface DisclosureConsentStore {
  loadAcceptedVersion(): Promise<number | null>
  saveAcceptedVersion(version: number): Promise<void>
}
