import { type PendingRuleChange, remainingMinutes, type RuleUpdateOutcome } from '@block-apps/core'
import { describeEffectiveMoment } from './describeEffectiveMoment'

export function describeRemovalOutcome(
  ruleName: string,
  { effectiveAt }: PendingRuleChange,
  now: Date,
): string {
  if (remainingMinutes(effectiveAt, now) === 0) return `Regra removida: ${ruleName}.`
  const effectiveMoment = describeEffectiveMoment(effectiveAt, now)
  return `Remoção pedida: ${ruleName}. O bloqueio continua até ${effectiveMoment}.`
}

export function describeUpdateOutcome(
  ruleName: string,
  outcome: RuleUpdateOutcome,
  earlierRequest: PendingRuleChange | undefined,
  now: Date,
): string {
  const appliedText = `Mudança salva: ${ruleName}. Já vale; os aparelhos recebem na próxima sincronização.`
  if (outcome.status === 'applied') {
    if (!earlierRequest) return appliedText
    return `${appliedText} O pedido que estava em espera continua e vai substituir esta mudança.`
  }
  const { effectiveAt } = outcome.change
  if (remainingMinutes(effectiveAt, now) === 0) return appliedText
  const effectiveMoment = describeEffectiveMoment(effectiveAt, now)
  return `Mudança pedida: ${ruleName}. A regra atual vale até ${effectiveMoment}.`
}
