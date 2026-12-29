import type { HttpApiClient } from '../../../http/client/HttpApiClient'
import type { AccountGateway } from '../../contracts/AccountGateway'

type AccountDeletionReply = { readonly deleted?: unknown } | undefined

export class HttpAccountGateway implements AccountGateway {
  constructor(private readonly http: Pick<HttpApiClient, 'get' | 'delete'>) {}

  async deleteOwnAccount(): Promise<void> {
    await this.http.delete<void>('/account')
  }

  async isAccountDeleted(userId: string): Promise<boolean> {
    const reply = await this.http.get<AccountDeletionReply>(
      `/deleted-accounts/${encodeURIComponent(userId)}`,
    )
    return reply?.deleted === true
  }
}
