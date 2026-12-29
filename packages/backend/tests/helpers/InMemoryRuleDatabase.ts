import type { BlockRule, PendingRuleChange, RuleSchedule } from '@block-apps/core'
import type { CooldownSettingsStore } from '../../src/cooldown/contracts/CooldownSettingsStore'
import type { DueChangeApplier } from '../../src/cooldown/contracts/DueChangeApplier'
import type { SiteRuleReader } from '../../src/dns/contracts/SiteRuleReader'
import type { DeviceStatus, DeviceStore, ReportedDevice } from '../../src/devices/contracts/DeviceStore'
import { ConflictError } from '../../src/domain/errors/ConflictError'
import { RuleQuotaExceededError } from '../../src/domain/errors/RuleQuotaExceededError'
import type { BlockRuleStore } from '../../src/rules/contracts/BlockRuleStore'
import { applyChangeToRule } from './applyChangeToRule'
import { InMemoryPendingChanges } from './memory/InMemoryPendingChanges'
import { InMemoryRuleCounters } from './memory/InMemoryRuleCounters'
import { userScopedKey } from './memory/userScopedKey'
import { rescheduleStoredRule } from './rescheduleStoredRule'
import type { StoredEntry } from './StoredEntry'

export class InMemoryRuleDatabase
  implements BlockRuleStore, DueChangeApplier, CooldownSettingsStore, DeviceStore, SiteRuleReader
{
  private readonly rules = new Map<string, StoredEntry<BlockRule>>()
  readonly pendingChanges = new InMemoryPendingChanges((userId, ruleId) =>
    this.rules.has(userScopedKey(userId, ruleId)),
  )
  readonly ruleCounters = new InMemoryRuleCounters()
  private readonly devices = new Map<string, StoredEntry<ReportedDevice>>()
  private readonly cooldownHoursByUser = new Map<string, number>()

  setCooldownHours(userId: string, cooldownHours: number): void {
    this.cooldownHoursByUser.set(userId, cooldownHours)
  }

  async listRulesByUser(userId: string): Promise<BlockRule[]> {
    return [...this.rules.values()].filter((entry) => entry.userId === userId).map((entry) => entry.content)
  }

  async listSiteRulesByUser(userId: string): Promise<BlockRule[]> {
    return (await this.listRulesByUser(userId)).filter((rule) => rule.targetType === 'site')
  }

  async findById(userId: string, ruleId: string): Promise<BlockRule | null> {
    return this.rules.get(userScopedKey(userId, ruleId))?.content ?? null
  }

  async insert(userId: string, rule: BlockRule): Promise<void> {
    this.storeNewRule(userId, rule)
  }

  async insertWithinQuota(userId: string, rule: BlockRule, maxRules: number): Promise<void> {
    if (!this.ruleCounters.takeSlotBelow(userId, maxRules)) throw new RuleQuotaExceededError(maxRules)
    try {
      this.storeNewRule(userId, rule)
    } catch (error: unknown) {
      this.ruleCounters.releaseSlot(userId)
      throw error
    }
  }

  private storeNewRule(userId: string, rule: BlockRule): void {
    const key = userScopedKey(userId, rule.id)
    if (this.rules.has(key)) throw new ConflictError('rule already exists')
    this.rules.set(key, { userId, content: rule })
  }

  async updateSchedule(userId: string, readRule: BlockRule, requested: RuleSchedule): Promise<BlockRule> {
    const key = userScopedKey(userId, readRule.id)
    const updatedRule = rescheduleStoredRule(this.rules.get(key)?.content, readRule, requested)
    this.rules.set(key, { userId, content: updatedRule })
    return updatedRule
  }

  async applyDueChange(userId: string, change: PendingRuleChange): Promise<boolean> {
    const key = userScopedKey(userId, change.ruleId)
    const rule = this.rules.get(key)
    if (!rule || this.pendingChanges.peekEffectiveAt(userId, change.ruleId) !== change.effectiveAt) return false
    if (change.kind === 'delete' && !this.ruleCounters.releaseSlot(userId)) return false
    if (change.kind === 'delete') this.rules.delete(key)
    else this.rules.set(key, { userId, content: applyChangeToRule(rule.content, change) })
    this.pendingChanges.discard(userId, change.ruleId)
    return true
  }

  async readCooldownHours(userId: string): Promise<number> {
    return this.cooldownHoursByUser.get(userId) ?? 24
  }

  async saveStatus(userId: string, status: DeviceStatus, reportedAt: string): Promise<void> {
    this.devices.set(userScopedKey(userId, status.deviceId), {
      userId,
      content: { ...status, lastSeen: reportedAt },
    })
  }

  async listDevicesByUser(userId: string): Promise<ReportedDevice[]> {
    return [...this.devices.values()].filter((entry) => entry.userId === userId).map((entry) => entry.content)
  }
}
