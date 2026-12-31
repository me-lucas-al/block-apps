import { isRuleProtectionCancelled, type NewBlockRule } from '@block-apps/api'
import type { BlockRule, PendingRuleChange, RuleSchedule } from '@block-apps/core'
import { useState } from 'react'
import { describeRemovalOutcome, describeUpdateOutcome } from '../../rules/changes/describeRequestOutcome'
import { buildScheduleUpdate } from '../../rules/drafts/buildScheduleUpdate'
import { describeRuleFailure } from '../../rules/failures/describeRuleFailure'
import { ruleIsMissing } from '../../rules/failures/ruleIsMissing'
import { describeRuleTarget } from '../../rules/texts/describeRuleTarget'
import { useServices } from '../../services/ServicesContext'
import type { ChangeRulesThenReload } from './useRules'

export type RulesNotice = {
  readonly tone: 'success' | 'error'
  readonly text: string
}

export function useRuleChanges(changeRulesThenReload: ChangeRulesThenReload) {
  const { ruleRepository, pendingRuleChanges } = useServices()
  const [notice, setNotice] = useState<RulesNotice | null>(null)

  const announceSuccess = (text: string) => setNotice({ tone: 'success', text })

  const announceFailure = (failure: unknown) =>
    setNotice({ tone: 'error', text: describeRuleFailure(failure) })

  const announceFailureOf = async (change: () => Promise<void>) => {
    setNotice(null)
    try {
      await change()
    } catch (failure) {
      if (isRuleProtectionCancelled(failure)) return
      announceFailure(failure)
    }
  }

  const createRule = async (newRule: NewBlockRule) => {
    setNotice(null)
    await changeRulesThenReload(() => ruleRepository.create(newRule))
    const createdText = newRule.targetType === 'protection' ? 'Proteção ligada' : 'Regra criada'
    announceSuccess(`${createdText}: ${describeRuleTarget(newRule)}.`)
  }

  const saveSchedule = async (
    rule: BlockRule,
    schedule: RuleSchedule,
    earlierRequest: PendingRuleChange | undefined,
  ) => {
    setNotice(null)
    const scheduleUpdate = buildScheduleUpdate(schedule)
    try {
      const outcome = await changeRulesThenReload(() =>
        ruleRepository.requestUpdate(rule.id, scheduleUpdate),
      )
      announceSuccess(describeUpdateOutcome(describeRuleTarget(rule), outcome, earlierRequest, new Date()))
    } catch (failure) {
      if (!ruleIsMissing(failure)) throw failure
      announceFailure(failure)
    }
  }

  const requestRemoval = (rule: BlockRule) =>
    announceFailureOf(async () => {
      const change = await changeRulesThenReload(() => pendingRuleChanges.requestRemoval(rule.id))
      announceSuccess(describeRemovalOutcome(describeRuleTarget(rule), change, new Date()))
    })

  const cancelRequest = (rule: BlockRule) =>
    announceFailureOf(async () => {
      await changeRulesThenReload(() => pendingRuleChanges.cancelPendingChange(rule.id))
      announceSuccess(`Pedido cancelado: ${describeRuleTarget(rule)}.`)
    })

  const turnOnProtection = (newRule: NewBlockRule) => announceFailureOf(() => createRule(newRule))

  const dismissNotice = () => setNotice(null)

  return {
    notice,
    dismissNotice,
    createRule,
    saveSchedule,
    requestRemoval,
    cancelRequest,
    turnOnProtection,
  }
}

export type RuleChanges = ReturnType<typeof useRuleChanges>
