import { GetCommand, PutCommand } from '@aws-sdk/lib-dynamodb'
import type {
  AccountDeletionState,
  DeletedAccountStore,
} from '../../../accounts/contracts/DeletedAccountStore'
import { deletedAccountKey } from '../keys/deletedAccountKey'
import type { TableContext } from '../TableContext'

export class DynamoDeletedAccountStore implements DeletedAccountStore {
  constructor(private readonly context: TableContext) {}

  async saveDeletionState(
    userId: string,
    state: AccountDeletionState,
    changedAt: string,
  ): Promise<void> {
    await this.context.client.send(
      new PutCommand({
        TableName: this.context.tableName,
        Item: { ...deletedAccountKey(userId), state, changedAt },
      }),
    )
  }

  async readDeletionState(userId: string): Promise<AccountDeletionState | null> {
    const { Item } = await this.context.client.send(
      new GetCommand({
        TableName: this.context.tableName,
        Key: deletedAccountKey(userId),
        ConsistentRead: true,
      }),
    )
    if (!Item) return null
    return Item['state'] === 'finished' ? 'finished' : 'started'
  }
}
