import { describe, expect, it, vi } from 'vitest'
import { LeaveDeletedAccountUseCase } from '../LeaveDeletedAccountUseCase'

describe('LeaveDeletedAccountUseCase', () => {
  it('opens the conclusion before ending the session, so the login page never takes its place', async () => {
    const steps: string[] = []
    const signOut = async () => void steps.push('signed out')
    const useCase = new LeaveDeletedAccountUseCase({ signOut }, () => steps.push('conclusion'))

    await useCase.leaveDeletedAccount()

    expect(steps).toEqual(['conclusion', 'signed out'])
  })

  it('ignores a token that the server can no longer revoke', async () => {
    const signOut = vi.fn().mockRejectedValue(new Error('revocation failed'))

    await expect(
      new LeaveDeletedAccountUseCase({ signOut }, vi.fn()).leaveDeletedAccount(),
    ).resolves.toBeUndefined()
  })
})
