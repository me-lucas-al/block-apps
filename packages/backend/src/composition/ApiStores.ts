import type { DeletedAccountStore } from '../accounts/contracts/DeletedAccountStore'
import type { CooldownSettingsStore } from '../cooldown/contracts/CooldownSettingsStore'
import type { DueChangeApplier } from '../cooldown/contracts/DueChangeApplier'
import type { PendingChangeStore } from '../cooldown/contracts/PendingChangeStore'
import type { DnsSettingsStore } from '../dns/contracts/DnsSettingsStore'
import type { DnsTokenLookup } from '../dns/contracts/DnsTokenLookup'
import type { DeviceStore } from '../devices/contracts/DeviceStore'
import type { BlockGroupStore } from '../groups/contracts/BlockGroupStore'
import type { ProfilePhotoStorage } from '../profile-photo/contracts/ProfilePhotoStorage'
import type { RuleProtectionStore } from '../rule-protection/contracts/RuleProtectionStore'
import type { BlockRuleStore } from '../rules/contracts/BlockRuleStore'
import type { RuleCountStore } from '../rules/contracts/RuleCountStore'

export type ApiStores = {
  readonly blockRuleStore: BlockRuleStore
  readonly blockGroupStore: BlockGroupStore
  readonly profilePhotoStorage: ProfilePhotoStorage
  readonly ruleCountStore: RuleCountStore
  readonly pendingChangeStore: PendingChangeStore
  readonly dueChangeApplier: DueChangeApplier
  readonly cooldownSettingsStore: CooldownSettingsStore
  readonly deviceStore: DeviceStore
  readonly dnsSettingsStore: DnsSettingsStore
  readonly dnsTokenLookup: DnsTokenLookup
  readonly deletedAccountStore: DeletedAccountStore
  readonly ruleProtectionStore: RuleProtectionStore
}
