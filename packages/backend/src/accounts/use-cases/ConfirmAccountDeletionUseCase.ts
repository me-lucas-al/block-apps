import type { UserReader } from '../../users/contracts/UserReader'
import type { DeletedAccountStore } from '../contracts/DeletedAccountStore'
import type { AccountRemover } from '../removal/AccountRemover'

export class ConfirmAccountDeletionUseCase {
  constructor(
    private readonly deletedAccountStore: Pick<DeletedAccountStore, 'readDeletionState'>,
    private readonly userReader: Pick<UserReader, 'find'>,
    private readonly accountRemover: Pick<AccountRemover, 'finishRemoval'>,
  ) {}

  async isAccountDeleted(userId: string): Promise<boolean> {
    const deletionState = await this.deletedAccountStore.readDeletionState(userId)
    if (deletionState !== 'started') return deletionState === 'finished'
    if (await this.userReader.find(userId)) return false
    await this.accountRemover.finishRemoval(userId)
    return true
  }
}
