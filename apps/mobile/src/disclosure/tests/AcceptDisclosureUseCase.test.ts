import { describe, expect, it } from 'vitest'
import { AcceptDisclosureUseCase } from '../AcceptDisclosureUseCase'
import { buildConsentStore, buildDisclosedCheck } from './disclosureFixtures'

describe('AcceptDisclosureUseCase', () => {
  it('saves the accepted version and then opens the settings', async () => {
    const consentStore = buildConsentStore(null)
    const check = buildDisclosedCheck({ active: false })
    await new AcceptDisclosureUseCase({ listChecks: () => [check] }, consentStore).acceptDisclosure(check)
    expect(consentStore.saveAcceptedVersion).toHaveBeenCalledWith(2)
    expect(check.performAction).toHaveBeenCalledOnce()
  })

  it('does not open the settings when the service is already on', async () => {
    const consentStore = buildConsentStore(null)
    const check = buildDisclosedCheck({ active: true })
    await new AcceptDisclosureUseCase({ listChecks: () => [check] }, consentStore).acceptDisclosure(check)
    expect(consentStore.saveAcceptedVersion).toHaveBeenCalledWith(2)
    expect(check.performAction).not.toHaveBeenCalled()
  })

  it('opens the settings when the service was turned off while the disclosure was open', async () => {
    const shownCheck = buildDisclosedCheck({ active: true })
    const useCase = new AcceptDisclosureUseCase(
      { listChecks: () => [buildDisclosedCheck({ active: false })] },
      buildConsentStore(null),
    )
    await useCase.acceptDisclosure(shownCheck)
    expect(shownCheck.performAction).toHaveBeenCalledOnce()
  })

  it('does not open the settings when the consent could not be saved', async () => {
    const consentStore = buildConsentStore(null)
    consentStore.saveAcceptedVersion.mockRejectedValue(new Error('keystore failure'))
    const check = buildDisclosedCheck({ active: false })
    const useCase = new AcceptDisclosureUseCase({ listChecks: () => [check] }, consentStore)
    await expect(useCase.acceptDisclosure(check)).rejects.toThrow()
    expect(check.performAction).not.toHaveBeenCalled()
  })
})
