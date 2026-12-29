import { describe, expect, it } from 'vitest'
import type { ProtectionCheck } from '../../ports/protection/ProtectionPort'
import { FindDisclosureAwaitingConsentUseCase } from '../FindDisclosureAwaitingConsentUseCase'
import { buildConsentStore, buildDisclosedCheck } from './disclosureFixtures'

function findAwaiting(check: ProtectionCheck, consentStore = buildConsentStore(null)) {
  const useCase = new FindDisclosureAwaitingConsentUseCase({ listChecks: () => [check] }, consentStore)
  return useCase.findDisclosureAwaitingConsent()
}

describe('FindDisclosureAwaitingConsentUseCase', () => {
  it('finds the disclosure when the service was already on and nothing was accepted', async () => {
    const check = buildDisclosedCheck()
    expect(await findAwaiting(check)).toBe(check)
  })

  it('finds the disclosure when only an older version was accepted', async () => {
    const check = buildDisclosedCheck()
    expect(await findAwaiting(check, buildConsentStore(1))).toBe(check)
  })

  it('finds nothing when the current version was accepted', async () => {
    expect(await findAwaiting(buildDisclosedCheck(), buildConsentStore(2))).toBeNull()
  })

  it('finds nothing while the service is off', async () => {
    expect(await findAwaiting(buildDisclosedCheck({ active: false }))).toBeNull()
  })

  it('ignores checks without a disclosure and does not read the consent', async () => {
    const consentStore = buildConsentStore(null)
    const { disclosure: _disclosure, ...screenTimeCheck } = buildDisclosedCheck()
    expect(await findAwaiting(screenTimeCheck, consentStore)).toBeNull()
    expect(consentStore.loadAcceptedVersion).not.toHaveBeenCalled()
  })

  it('treats an unreadable consent as not accepted', async () => {
    const consentStore = buildConsentStore(2)
    consentStore.loadAcceptedVersion.mockRejectedValue(new Error('keystore failure'))
    const check = buildDisclosedCheck()
    expect(await findAwaiting(check, consentStore)).toBe(check)
  })
})
