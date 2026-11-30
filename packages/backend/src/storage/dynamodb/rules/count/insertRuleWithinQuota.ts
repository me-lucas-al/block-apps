import type { BlockRule } from '@block-apps/core'
import { ConflictError } from '../../../../domain/errors/ConflictError'
import { RuleQuotaExceededError } from '../../../../domain/errors/RuleQuotaExceededError'
import { readFailedConditionIndexes } from '../../conditions/readFailedConditionIndexes'
import { sendTransactionRetryingConflicts } from '../../conditions/sendTransactionRetryingConflicts'
import type { TableContext } from '../../TableContext'
import { toRuleItem } from '../ruleItem'
import { buildRuleCountIncrement } from './buildRuleCountItems'

const QUOTA_ITEM_INDEX = 1

export async function insertRuleWithinQuota(
  context: TableContext,
  userId: string,
  rule: BlockRule,
  maxRules: number,
): Promise<void> {
  const storeRule = {
    Put: {
      TableName: context.tableName,
      Item: toRuleItem(userId, rule),
      ConditionExpression: 'attribute_not_exists(pk)',
    },
  }
  const takeQuotaSlot = buildRuleCountIncrement(context.tableName, userId, maxRules)
  try {
    await sendTransactionRetryingConflicts(context, [storeRule, takeQuotaSlot])
  } catch (error: unknown) {
    const failedIndexes = readFailedConditionIndexes(error)
    if (!failedIndexes) throw error
    if (failedIndexes.includes(QUOTA_ITEM_INDEX)) throw new RuleQuotaExceededError(maxRules)
    throw new ConflictError('rule already exists')
  }
}
