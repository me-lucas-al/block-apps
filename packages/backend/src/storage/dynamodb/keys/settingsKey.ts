import { userPartitionKey } from './partitionKeys'
import { SETTINGS_SORT_KEY } from './sortKeys'

export function settingsKey(userId: string): { readonly pk: string; readonly sk: string } {
  return { pk: userPartitionKey(userId), sk: SETTINGS_SORT_KEY }
}
