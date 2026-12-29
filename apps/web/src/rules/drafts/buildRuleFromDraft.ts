import type { NewBlockRule } from '@block-apps/api'
import {
  buildScheduledRule,
  normalizeKeywordTarget,
  normalizeSiteTarget,
  parseAppIdentifier,
  type RuleSchedule,
} from '@block-apps/core'
import { RuleDraftError, type RuleDraftProblem } from './RuleDraftError'
import type { RuleKind } from './ruleKinds'

export type RuleDraft = {
  readonly kind: RuleKind
  readonly target: string
  readonly schedule: RuleSchedule
}

type TargetReader = {
  readonly normalizeTarget: (typedTarget: string) => string | null
  readonly problem: RuleDraftProblem
}

const TARGET_READERS: Readonly<Record<RuleKind, TargetReader>> = {
  app: { normalizeTarget: parseAppIdentifier, problem: 'invalid-app' },
  site: { normalizeTarget: normalizeSiteTarget, problem: 'invalid-site' },
  keyword: { normalizeTarget: normalizeKeywordTarget, problem: 'invalid-keyword' },
}

export function buildRuleFromDraft({ kind, target, schedule }: RuleDraft): NewBlockRule {
  const { normalizeTarget, problem } = TARGET_READERS[kind]
  const normalizedTarget = normalizeTarget(target)
  if (!normalizedTarget) throw new RuleDraftError(problem)

  const { rule, error } = buildScheduledRule(
    kind,
    normalizedTarget,
    schedule.mode,
    schedule.windows,
  )
  if (error !== null) throw new RuleDraftError(error)
  return rule
}
