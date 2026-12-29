import type { UserReader } from '../../users/contracts/UserReader'
import type { LastAdminGuard } from '../../users/guards/LastAdminGuard'
import { isUsableAdmin } from '../../users/model/isUsableAdmin'
import type { AccountRemover } from '../removal/AccountRemover'

export class DeleteOwnAccountUseCase {
  constructor(
    private readonly userReader: UserReader,
    private readonly lastAdminGuard: LastAdminGuard,
    private readonly accountRemover: AccountRemover,
  ) {}

  async deleteOwnAccount(userId: string): Promise<void> {
    const account = await this.userReader.find(userId)
    if (!account) return this.accountRemover.eraseAccountData(userId)
    if (isUsableAdmin(account)) await this.lastAdminGuard.requireAnotherAdmin()
    await this.accountRemover.removeAccount(account)
  }
}
