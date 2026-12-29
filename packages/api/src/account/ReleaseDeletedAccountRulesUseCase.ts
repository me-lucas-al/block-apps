import type { Authenticator } from '../auth/Authenticator'
import type { UserSession } from '../auth/UserSession'
import type { AccountGateway } from '../repositories/contracts/AccountGateway'
import type { RulesOwnerStore } from './contracts/RulesOwnerStore'

export type ReleaseDeletedAccountRulesDependencies = {
  readonly rulesOwnerStore: RulesOwnerStore
  readonly accountGateway: Pick<AccountGateway, 'isAccountDeleted'>
  readonly userSession: Pick<UserSession, 'currentUserId'>
  readonly authenticator: Pick<Authenticator, 'signOut'>
  readonly clearLocalRules: (ownerId: string) => Promise<void>
}

export class ReleaseDeletedAccountRulesUseCase {
  constructor(private readonly dependencies: ReleaseDeletedAccountRulesDependencies) {}

  async releaseRulesIfAccountWasDeleted(): Promise<boolean> {
    const { rulesOwnerStore, accountGateway, userSession, clearLocalRules } = this.dependencies
    const ownerId = (await rulesOwnerStore.loadOwnerId()) ?? (await userSession.currentUserId())
    if (!ownerId) return false
    if (!(await accountGateway.isAccountDeleted(ownerId))) return false
    await clearLocalRules(ownerId)
    await rulesOwnerStore.clearOwnerId()
    await this.endSessionOf(ownerId)
    return true
  }

  private async endSessionOf(deletedUserId: string): Promise<void> {
    const { userSession, authenticator } = this.dependencies
    if ((await userSession.currentUserId()) !== deletedUserId) return
    await authenticator.signOut().catch(() => undefined)
  }
}
