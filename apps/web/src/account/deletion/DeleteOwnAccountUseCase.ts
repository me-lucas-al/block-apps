import { type AccountGateway, ApiError, type UserSession } from '@block-apps/api'
import { isAccountDeletedFailure, isDeletionInProgressFailure } from '../../session/accountDeletionFailures'
import { AccountEmailMismatchError } from './AccountEmailMismatchError'
import { SignedOutBeforeDeletionError } from './SignedOutBeforeDeletionError'
import { UnconfirmedAccountDeletionError } from './UnconfirmedAccountDeletionError'

type DeletionSession = Pick<UserSession, 'currentUserEmail' | 'currentUserId'>

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

function isDefiniteRefusal(failure: unknown, deletionWasChecked: boolean): boolean {
  if (!(failure instanceof ApiError) || isDeletionInProgressFailure(failure)) return false
  if (failure.status === 401) return deletionWasChecked
  return failure.status < 500
}

export class DeleteOwnAccountUseCase {
  constructor(
    private readonly accountGateway: AccountGateway,
    private readonly userSession: DeletionSession,
  ) {}

  async deleteOwnAccount(typedEmail: string): Promise<void> {
    await this.requireSessionEmail(typedEmail)
    const userId = await this.userSession.currentUserId()
    try {
      await this.accountGateway.deleteOwnAccount()
    } catch (failure) {
      if (isAccountDeletedFailure(failure)) return
      const accountWasDeleted = userId ? await this.checkDeletion(userId) : null
      if (accountWasDeleted) return
      if (isDefiniteRefusal(failure, accountWasDeleted !== null)) throw failure
      throw new UnconfirmedAccountDeletionError(failure)
    }
  }

  private async requireSessionEmail(typedEmail: string): Promise<void> {
    const sessionEmail = await this.userSession.currentUserEmail()
    if (sessionEmail === null) throw new SignedOutBeforeDeletionError()
    if (normalizeEmail(typedEmail) !== normalizeEmail(sessionEmail)) throw new AccountEmailMismatchError()
  }

  private checkDeletion(userId: string): Promise<boolean | null> {
    return this.accountGateway.isAccountDeleted(userId).catch(() => null)
  }
}
