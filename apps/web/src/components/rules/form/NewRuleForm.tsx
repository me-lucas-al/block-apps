import type { NewBlockRule } from '@block-apps/api'
import { useEffect, useRef, useState } from 'react'
import { useFormSubmission } from '../../../hooks/useFormSubmission'
import { buildRuleFromDraft } from '../../../rules/drafts/buildRuleFromDraft'
import { NEW_RULE_SCHEDULE } from '../../../rules/drafts/initialSchedule'
import { RULE_KIND_TEXTS, RULE_KINDS, type RuleKind } from '../../../rules/drafts/ruleKinds'
import { describeRuleFailure } from '../../../rules/failures/describeRuleFailure'
import { ChoiceGroup } from '../../forms/ChoiceGroup'
import { ScheduleFields } from '../schedule/ScheduleFields'
import { RuleFormActions } from './RuleFormActions'
import { RuleTargetField } from './RuleTargetField'

const KIND_OPTIONS = RULE_KINDS.map((kind) => ({
  choice: kind,
  label: RULE_KIND_TEXTS[kind].label,
  description: RULE_KIND_TEXTS[kind].appliesTo,
}))

type NewRuleFormProps = {
  readonly onCreateRule: (newRule: NewBlockRule) => Promise<void>
  readonly onClose: () => void
}

export function NewRuleForm({ onCreateRule, onClose }: NewRuleFormProps) {
  const [kind, setKind] = useState<RuleKind>('app')
  const [target, setTarget] = useState('')
  const [schedule, setSchedule] = useState(NEW_RULE_SCHEDULE)
  const { submitting, errorMessage, submitWith } = useFormSubmission(describeRuleFailure)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => headingRef.current?.focus(), [])

  const chooseKind = (chosenKind: RuleKind) => {
    setKind(chosenKind)
    setTarget('')
  }

  const createRuleFromForm = async () => {
    await onCreateRule(buildRuleFromDraft({ kind, target, schedule }))
    onClose()
  }

  return (
    <form className="rule-form" noValidate onSubmit={submitWith(createRuleFromForm)}>
      <h2 ref={headingRef} tabIndex={-1}>
        Nova regra
      </h2>
      <ChoiceGroup
        legend="O que bloquear"
        options={KIND_OPTIONS}
        selectedChoice={kind}
        onChoose={chooseKind}
      />
      <RuleTargetField kind={kind} target={target} onTargetChange={setTarget} />
      <ScheduleFields schedule={schedule} onScheduleChange={setSchedule} />
      <RuleFormActions
        submitLabel="Criar regra"
        submitting={submitting}
        errorMessage={errorMessage}
        onCancel={onClose}
      />
    </form>
  )
}
