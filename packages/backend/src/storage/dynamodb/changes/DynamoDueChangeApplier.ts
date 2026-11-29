import type { PendingRuleChange } from '@block-apps/core'
import type { DueChangeApplier } from '../../../cooldown/contracts/DueChangeApplier'
import { buildRuleChangeItem } from './buildRuleChangeItem'
import { readFailedConditionIndexes } from '../conditions/readFailedConditionIndexes'
import { sendTransactionRetryingConflicts } from '../conditions/sendTransactionRetryingConflicts'
import { userPartitionKey } from '../keys/partitionKeys'
import { changeSortKey, ruleSortKey } from '../keys/sortKeys'
import { buildRuleCountDecrement } from '../rules/count/buildRuleCountItems'
import type { TableContext } from '../TableContext'

export class DynamoDueChangeApplier implements DueChangeApplier {
  constructor(private readonly context: TableContext) {}

  async applyDueChange(userId: string, change: PendingRuleChange): Promise<boolean> {
    const partitionKey = userPartitionKey(userId)
    const ruleKey = { pk: partitionKey, sk: ruleSortKey(change.ruleId) }
    const removePendingChange = {
      Delete: {
        TableName: this.context.tableName,
        Key: { pk: partitionKey, sk: changeSortKey(change.ruleId) },
        ConditionExpression: 'effectiveAt = :effectiveAt',
        ExpressionAttributeValues: { ':effectiveAt': change.effectiveAt },
      },
    }
    const changeOnRule = buildRuleChangeItem(this.context.tableName, ruleKey, change)
    const releaseQuotaSlot =
      change.kind === 'delete' ? [buildRuleCountDecrement(this.context.tableName, userId)] : []
    try {
      await sendTransactionRetryingConflicts(this.context, [
        changeOnRule,
        removePendingChange,
        ...releaseQuotaSlot,
      ])
      return true
    } catch (error: unknown) {
      if (readFailedConditionIndexes(error)) return false
      throw error
    }
  }
}
