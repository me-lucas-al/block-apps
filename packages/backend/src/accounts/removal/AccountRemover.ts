import type { Clock } from '../../domain/time/Clock'
import type { UserDataEraser } from '../../users/contracts/UserDataEraser'
import type { UserRemover } from '../../users/contracts/UserRemover'
import type { DirectoryUser } from '../../users/model/DirectoryUser'
import type { DeletedAccountStore } from '../contracts/DeletedAccountStore'

export class AccountRemover {
  constructor(
    private readonly deletedAccountStore: DeletedAccountStore,
    private readonly userDataEraser: UserDataEraser,
    private readonly userRemover: UserRemover,
    private readonly clock: Clock,
  ) {}

  async removeAccount(account: DirectoryUser): Promise<void> {
    await this.eraseAccountData(account.id)
    await this.userRemover.remove(account.username)
  }

  async eraseAccountData(userId: string): Promise<void> {
    await this.deletedAccountStore.markAccountAsDeleted(userId, this.clock().toISOString())
    await this.userDataEraser.eraseAllDataOf(userId)
  }
}
