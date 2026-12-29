import { act, cleanup, renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createDisclosureUseCases } from '../../../disclosure/createDisclosureUseCases'
import { buildConsentStore, buildDisclosedCheck } from '../../../disclosure/tests/disclosureFixtures'
import { useDisclosureConsent } from '../useDisclosureConsent'

const appState = vi.hoisted(() => ({ notifyChange: (_state: string): void => undefined }))

vi.mock('react-native', () => ({
  AppState: {
    addEventListener: (_event: string, listener: (state: string) => void) => {
      appState.notifyChange = listener
      return { remove: () => undefined }
    },
  },
}))

function renderConsent(active: boolean) {
  const check = buildDisclosedCheck({ active })
  const consentStore = buildConsentStore(null)
  const useCases = createDisclosureUseCases({ listChecks: () => [check] }, consentStore)
  const { result: consent } = renderHook(() => useDisclosureConsent(useCases))
  return { check, consentStore, consent }
}

const returnToApp = () => act(async () => appState.notifyChange('active'))

describe('useDisclosureConsent', () => {
  afterEach(cleanup)

  it('shows the disclosure on open and stops after it is accepted', async () => {
    const { check, consent } = renderConsent(true)
    await waitFor(() => expect(consent.current.disclosedCheck).toBe(check))

    await act(() => consent.current.acceptDisclosure())
    await returnToApp()

    expect(consent.current.disclosedCheck).toBeNull()
  })

  it('saves nothing when declined or dismissed and asks again on return to the app', async () => {
    const { check, consentStore, consent } = renderConsent(true)
    await waitFor(() => expect(consent.current.disclosedCheck).toBe(check))

    act(() => consent.current.declineDisclosure())
    expect(consent.current.disclosedCheck).toBeNull()
    expect(consentStore.saveAcceptedVersion).not.toHaveBeenCalled()
    expect(check.performAction).not.toHaveBeenCalled()

    await returnToApp()
    expect(consent.current.disclosedCheck).toBe(check)
  })

  it('ignores a search that finishes after the disclosure was closed', async () => {
    const { check, consentStore, consent } = renderConsent(true)
    await waitFor(() => expect(consent.current.disclosedCheck).toBe(check))
    let finishSearch = (): void => undefined
    consentStore.loadAcceptedVersion.mockImplementationOnce(
      () => new Promise((resolve) => (finishSearch = () => resolve(null))),
    )
    await returnToApp()

    await act(() => consent.current.acceptDisclosure())
    await act(async () => finishSearch())

    expect(consent.current.disclosedCheck).toBeNull()
  })

  it('opens the settings only after the opened disclosure is accepted', async () => {
    const { check, consent } = renderConsent(false)
    await returnToApp()
    expect(consent.current.disclosedCheck).toBeNull()

    act(() => consent.current.openDisclosure(check))
    expect(check.performAction).not.toHaveBeenCalled()

    await act(() => consent.current.acceptDisclosure())
    expect(check.performAction).toHaveBeenCalledOnce()
    expect(consent.current.disclosedCheck).toBeNull()
  })

  it('keeps the disclosure open with a message when the consent cannot be saved', async () => {
    const { check, consentStore, consent } = renderConsent(false)
    consentStore.saveAcceptedVersion.mockRejectedValue(new Error('keystore failure'))
    act(() => consent.current.openDisclosure(check))

    await act(() => consent.current.acceptDisclosure())

    expect(consent.current.disclosedCheck).toBe(check)
    expect(consent.current.consentFailure).not.toBeNull()
    expect(consent.current.accepting).toBe(false)
  })
})
