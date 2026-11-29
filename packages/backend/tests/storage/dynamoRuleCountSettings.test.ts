import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { DynamoCooldownSettingsStore } from '../../src/storage/dynamodb/settings/DynamoCooldownSettingsStore'
import { DynamoCooldownSettingsWriter } from '../../src/storage/dynamodb/settings/DynamoCooldownSettingsWriter'
import { DynamoRuleCountStore } from '../../src/storage/dynamodb/rules/count/DynamoRuleCountStore'
import { DynamoUserDataEraser } from '../../src/storage/dynamodb/users/DynamoUserDataEraser'
import { createLocalTable, DYNAMODB_LOCAL_ENDPOINT, type LocalTable } from '../helpers/dynamoLocal'

describe.skipIf(!DYNAMODB_LOCAL_ENDPOINT)('rule count in the SETTINGS item', () => {
  let table: LocalTable
  let ruleCountStore: DynamoRuleCountStore

  beforeEach(async () => {
    table = await createLocalTable(DYNAMODB_LOCAL_ENDPOINT ?? '')
    ruleCountStore = new DynamoRuleCountStore(table.context)
  })
  afterEach(async () => {
    await table.dropTable()
  })

  it('reads no count before the first initialization', async () => {
    expect(await ruleCountStore.readRuleCount('user-1')).toBeNull()
  })

  it('keeps the first initialization when a second one loses the race', async () => {
    await ruleCountStore.initializeRuleCount('user-1', 4)
    await ruleCountStore.initializeRuleCount('user-1', 9)
    expect(await ruleCountStore.readRuleCount('user-1')).toBe(4)
  })

  it('keeps the default cooldown when the item only holds the count', async () => {
    await ruleCountStore.initializeRuleCount('user-1', 4)
    const cooldownStore = new DynamoCooldownSettingsStore(table.context)
    expect(await cooldownStore.readCooldownHours('user-1')).toBe(24)
  })

  it('keeps the count when an administrator sets the cooldown', async () => {
    await ruleCountStore.initializeRuleCount('user-1', 4)
    await new DynamoCooldownSettingsWriter(table.context).writeCooldownHours('user-1', 48)
    expect(await ruleCountStore.readRuleCount('user-1')).toBe(4)
    expect(await new DynamoCooldownSettingsStore(table.context).readCooldownHours('user-1')).toBe(48)
  })

  it('erases the count together with the rest of the user data', async () => {
    await ruleCountStore.initializeRuleCount('user-1', 4)
    await new DynamoUserDataEraser(table.context).eraseAllDataOf('user-1')
    expect(await ruleCountStore.readRuleCount('user-1')).toBeNull()
  })
})
