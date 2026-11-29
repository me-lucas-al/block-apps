import { GetCommand } from '@aws-sdk/lib-dynamodb'
import type { RuleCountStore } from '../../../../rules/contracts/RuleCountStore'
import { readFailedConditionIndexes } from '../../conditions/readFailedConditionIndexes'
import { sendTransactionRetryingConflicts } from '../../conditions/sendTransactionRetryingConflicts'
import { settingsKey } from '../../keys/settingsKey'
import type { TableContext } from '../../TableContext'
import { buildRuleCountInitialization } from './buildRuleCountItems'

export class DynamoRuleCountStore implements RuleCountStore {
  constructor(private readonly context: TableContext) {}

  async readRuleCount(userId: string): Promise<number | null> {
    const { Item } = await this.context.client.send(
      new GetCommand({
        TableName: this.context.tableName,
        Key: settingsKey(userId),
        ConsistentRead: true,
      }),
    )
    const storedRuleCount = Item?.['ruleCount']
    return typeof storedRuleCount === 'number' ? storedRuleCount : null
  }

  async initializeRuleCount(userId: string, ruleCount: number): Promise<void> {
    const initialization = buildRuleCountInitialization(this.context.tableName, userId, ruleCount)
    try {
      await sendTransactionRetryingConflicts(this.context, [initialization])
    } catch (error: unknown) {
      if (!readFailedConditionIndexes(error)) throw error
    }
  }
}
