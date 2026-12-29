import type { AccountGateway } from '@block-apps/api'

export type RulesReleaseOutcome = 'released' | 'pending'

export async function deleteAccountAndReleaseRules(
  accountGateway: Pick<AccountGateway, 'deleteOwnAccount'>,
  syncRules: () => Promise<void>,
): Promise<RulesReleaseOutcome> {
  await accountGateway.deleteOwnAccount()
  return syncRules().then(
    () => 'released',
    () => 'pending',
  )
}
