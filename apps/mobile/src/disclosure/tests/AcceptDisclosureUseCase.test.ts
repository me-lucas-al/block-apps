import { describe, expect, it } from 'vitest'
import { AcceptDisclosureUseCase } from '../AcceptDisclosureUseCase'
import { buildConsentStore, buildDisclosedCheck } from './disclosureFixtures'

describe('AcceptDisclosureUseCase', () => {
  it('saves the accepted version and then opens the settings', async () => {
    const consentStore = buildConsentStore(null)
    const check = buildDisclosedCheck({ active: false })
    await new AcceptDisclosureUseCase(consentStore).acceptDisclosure(check)
    expect(consentStore.saveAcceptedVersion).toHaveBeenCalledWith(2)
    expect(check.performAction).toHaveBeenCalledOnce()
  })

  it('does not open the settings when the service is already on', async () => {
    const consentStore = buildConsentStore(null)
    const check = buildDisclosedCheck({ active: true })
    await new AcceptDisclosureUseCase(consentStore).acceptDisclosure(check)
    expect(consentStore.saveAcceptedVersion).toHaveBeenCalledWith(2)
    expect(check.performAction).not.toHaveBeenCalled()
  })

  it('does not open the settings when the consent could not be saved', async () => {
    const consentStore = buildConsentStore(null)
    consentStore.saveAcceptedVersion.mockRejectedValue(new Error('keystore failure'))
    const check = buildDisclosedCheck({ active: false })
    await expect(new AcceptDisclosureUseCase(consentStore).acceptDisclosure(check)).rejects.toThrow()
    expect(check.performAction).not.toHaveBeenCalled()
  })
})
