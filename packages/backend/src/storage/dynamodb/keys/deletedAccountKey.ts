const DELETED_ACCOUNT_SORT_KEY = 'DELETEDACCOUNT'

export function deletedAccountKey(userId: string): { readonly pk: string; readonly sk: string } {
  return { pk: `DELETEDACCOUNT#${userId}`, sk: DELETED_ACCOUNT_SORT_KEY }
}
