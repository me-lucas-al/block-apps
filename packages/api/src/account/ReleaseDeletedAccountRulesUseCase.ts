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
    const { rulesOwnerStore, accountGateway, userSession } = this.dependencies
    const signedInUserId = await userSession.currentUserId()
    const ownerId = (await rulesOwnerStore.loadOwnerId()) ?? signedInUserId
    if (!ownerId) return false
    const ownerWasDeleted = await accountGateway.isAccountDeleted(ownerId)
    if (ownerWasDeleted) await this.releaseRulesOf(ownerId)
    if (!signedInUserId) return ownerWasDeleted
    const signedInUserWasDeleted =
      signedInUserId === ownerId
        ? ownerWasDeleted
        : await accountGateway.isAccountDeleted(signedInUserId)
    if (signedInUserWasDeleted) await this.endSessionOf(signedInUserId)
    return ownerWasDeleted || signedInUserWasDeleted
  }

  private async releaseRulesOf(ownerId: string): Promise<void> {
    await this.dependencies.clearLocalRules(ownerId)
    await this.dependencies.rulesOwnerStore.clearOwnerId()
  }

  private async endSessionOf(deletedUserId: string): Promise<void> {
    const { userSession, authenticator } = this.dependencies
    if ((await userSession.currentUserId()) !== deletedUserId) return
    await authenticator.signOut().catch(() => undefined)
  }
}
