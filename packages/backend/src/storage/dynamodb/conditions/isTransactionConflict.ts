import { TransactionCanceledException } from '@aws-sdk/client-dynamodb'

export function isTransactionConflict(error: unknown): boolean {
  if (!(error instanceof TransactionCanceledException)) return false
  const reasons = error.CancellationReasons ?? []
  return reasons.some((reason) => reason.Code === 'TransactionConflict')
}
