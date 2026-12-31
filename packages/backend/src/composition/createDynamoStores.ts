import { DynamoDeletedAccountStore } from '../storage/dynamodb/accounts/DynamoDeletedAccountStore'
import { DynamoDueChangeApplier } from '../storage/dynamodb/changes/DynamoDueChangeApplier'
import { DynamoPendingChangeStore } from '../storage/dynamodb/changes/DynamoPendingChangeStore'
import { DynamoDeviceStore } from '../storage/dynamodb/devices/DynamoDeviceStore'
import { DynamoDnsSettingsStore } from '../storage/dynamodb/dns/DynamoDnsSettingsStore'
import { DynamoDnsTokenLookup } from '../storage/dynamodb/dns/DynamoDnsTokenLookup'
import { DynamoBlockGroupStore } from '../storage/dynamodb/groups/DynamoBlockGroupStore'
import { DynamoRuleCountStore } from '../storage/dynamodb/rules/count/DynamoRuleCountStore'
import { DynamoBlockRuleStore } from '../storage/dynamodb/rules/DynamoBlockRuleStore'
import { DynamoRuleProtectionStore } from '../storage/dynamodb/rule-protection/DynamoRuleProtectionStore'
import { DynamoCooldownSettingsStore } from '../storage/dynamodb/settings/DynamoCooldownSettingsStore'
import type { TableContext } from '../storage/dynamodb/TableContext'
import type { ApiStores } from './ApiStores'
import { createProfilePhotoStorage } from './createProfilePhotoStorage'

export function createDynamoStores(context: TableContext): ApiStores {
  return {
    blockRuleStore: new DynamoBlockRuleStore(context),
    blockGroupStore: new DynamoBlockGroupStore(context),
    profilePhotoStorage: createProfilePhotoStorage(),
    ruleCountStore: new DynamoRuleCountStore(context),
    pendingChangeStore: new DynamoPendingChangeStore(context),
    dueChangeApplier: new DynamoDueChangeApplier(context),
    cooldownSettingsStore: new DynamoCooldownSettingsStore(context),
    deviceStore: new DynamoDeviceStore(context),
    dnsSettingsStore: new DynamoDnsSettingsStore(context),
    dnsTokenLookup: new DynamoDnsTokenLookup(context),
    deletedAccountStore: new DynamoDeletedAccountStore(context),
    ruleProtectionStore: new DynamoRuleProtectionStore(context),
  }
}
