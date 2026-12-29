import type { UserSession } from '@block-apps/api'
import type { LeaveDeletedAccountUseCase } from '../account/deletion/LeaveDeletedAccountUseCase'
import { isAccountDeletedFailure } from './accountDeletionFailures'

export const SESSION_EXPIRED_NOTICE =
  'Sua sessão expirou. Entre de novo; suas regras continuam valendo nos aparelhos.'

export type EndLostSessionDependencies = {
  readonly leaveDeletedAccount: Pick<LeaveDeletedAccountUseCase, 'leaveDeletedAccount'>
  readonly userSession: Pick<UserSession, 'currentIdToken'>
  readonly reloadSession: () => Promise<void>
}

export class EndLostSessionUseCase {
  constructor(private readonly dependencies: EndLostSessionDependencies) {}

  async endLostSession(failure: unknown): Promise<string | null> {
    const { leaveDeletedAccount, userSession, reloadSession } = this.dependencies
    if (isAccountDeletedFailure(failure)) {
      await leaveDeletedAccount.leaveDeletedAccount()
      return null
    }
    await reloadSession()
    return (await userSession.currentIdToken()) ? null : SESSION_EXPIRED_NOTICE
  }
}
