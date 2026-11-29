import { describe, expect, it } from 'vitest'
import { ConflictError } from '../../src/domain/errors/ConflictError'
import { sendTransactionRetryingConflicts } from '../../src/storage/dynamodb/conditions/sendTransactionRetryingConflicts'
import { buildCancelingContext, buildCancellation } from '../helpers/storage/buildCancelingContext'

describe('sendTransactionRetryingConflicts', () => {
  it('sends once when nothing conflicts', async () => {
    const { context, sentCommandCount } = buildCancelingContext([null])
    await sendTransactionRetryingConflicts(context, [])
    expect(sentCommandCount()).toBe(1)
  })

  it('retries while the transaction conflicts and then succeeds', async () => {
    const conflict = buildCancellation('None', 'TransactionConflict')
    const { context, sentCommandCount } = buildCancelingContext([conflict, conflict, null])
    await sendTransactionRetryingConflicts(context, [])
    expect(sentCommandCount()).toBe(3)
  })

  it('gives up with a conflict error after the last attempt', async () => {
    const conflict = buildCancellation('TransactionConflict', 'None')
    const { context, sentCommandCount } = buildCancelingContext([conflict])
    await expect(sendTransactionRetryingConflicts(context, [])).rejects.toBeInstanceOf(ConflictError)
    expect(sentCommandCount()).toBe(8)
  })

  it('does not retry a failed condition', async () => {
    const failedCondition = buildCancellation('None', 'ConditionalCheckFailed')
    const { context, sentCommandCount } = buildCancelingContext([failedCondition])
    await expect(sendTransactionRetryingConflicts(context, [])).rejects.toBe(failedCondition)
    expect(sentCommandCount()).toBe(1)
  })
})
