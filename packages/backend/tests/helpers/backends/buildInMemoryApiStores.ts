import type { ApiStores } from '../../../src/composition/ApiStores'
import { InMemoryDnsSettingsStore } from '../InMemoryDnsSettingsStore'
import { InMemoryRuleDatabase } from '../InMemoryRuleDatabase'
import { InMemoryDeletedAccounts } from '../memory/InMemoryDeletedAccounts'
import { InMemoryRuleProtectionStore } from '../memory/InMemoryRuleProtectionStore'

export type InMemoryApiStores = {
  readonly stores: ApiStores
  readonly ruleDatabase: InMemoryRuleDatabase
  readonly dnsStore: InMemoryDnsSettingsStore
}

export function buildInMemoryApiStores(): InMemoryApiStores {
  const ruleDatabase = new InMemoryRuleDatabase()
  const dnsStore = new InMemoryDnsSettingsStore()
  const stores: ApiStores = {
    blockRuleStore: ruleDatabase,
    ruleCountStore: ruleDatabase.ruleCounters,
    pendingChangeStore: ruleDatabase.pendingChanges,
    dueChangeApplier: ruleDatabase,
    cooldownSettingsStore: ruleDatabase,
    deviceStore: ruleDatabase,
    dnsSettingsStore: dnsStore,
    dnsTokenLookup: dnsStore,
    deletedAccountStore: new InMemoryDeletedAccounts(),
    ruleProtectionStore: new InMemoryRuleProtectionStore(),
  }
  return { stores, ruleDatabase, dnsStore }
}
