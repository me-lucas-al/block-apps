import type { Clock } from '../../domain/time/Clock'
import type { UserDataEraser } from '../../users/contracts/UserDataEraser'
import type { UserRemover } from '../../users/contracts/UserRemover'
import type { DirectoryUser } from '../../users/model/DirectoryUser'
import type { AccountDeletionState, DeletedAccountStore } from '../contracts/DeletedAccountStore'

export class AccountRemover {
  constructor(
    private readonly deletedAccountStore: DeletedAccountStore,
    private readonly userDataEraser: UserDataEraser,
    private readonly userRemover: UserRemover,
    private readonly clock: Clock,
  ) {}

  async removeAccount(account: DirectoryUser): Promise<void> {
    await this.saveDeletionState(account.id, 'started')
    await this.userDataEraser.eraseAllDataOf(account.id)
    await this.userRemover.remove(account.username)
    await this.finishRemoval(account.id)
  }

  async finishRemoval(userId: string): Promise<void> {
    await this.userDataEraser.eraseAllDataOf(userId)
    await this.saveDeletionState(userId, 'finished')
  }

  private saveDeletionState(userId: string, state: AccountDeletionState): Promise<void> {
    return this.deletedAccountStore.saveDeletionState(userId, state, this.clock().toISOString())
  }
}
