import type { NewBlockRule } from '@block-apps/api'
import { useState } from 'react'
import { useFormSubmission } from '../../../hooks/useFormSubmission'
import { buildRuleFromDraft } from '../../../rules/drafts/buildRuleFromDraft'
import { NEW_RULE_SCHEDULE } from '../../../rules/drafts/initialSchedule'
import { RULE_KIND_TEXTS, RULE_KINDS, type RuleKind } from '../../../rules/drafts/ruleKinds'
import { describeRuleFailure } from '../../../rules/failures/describeRuleFailure'
import { ModalDialog } from '../../feedback/ModalDialog'
import { SegmentedChoice } from '../../forms/fields/SegmentedChoice'
import { ScheduleFields } from '../schedule/ScheduleFields'
import { RuleFormActions } from './RuleFormActions'
import { RuleTargetField } from './RuleTargetField'

const KIND_OPTIONS = RULE_KINDS.map((kind) => ({ choice: kind, label: RULE_KIND_TEXTS[kind].label }))

type NewRuleDialogProps = {
  readonly onCreateRule: (newRule: NewBlockRule) => Promise<void>
  readonly onClose: () => void
}

export function NewRuleDialog({ onCreateRule, onClose }: NewRuleDialogProps) {
  const [kind, setKind] = useState<RuleKind>('app')
  const [target, setTarget] = useState('')
  const [schedule, setSchedule] = useState(NEW_RULE_SCHEDULE)
  const { submitting, errorMessage, submitWith } = useFormSubmission(describeRuleFailure)

  const chooseKind = (chosenKind: RuleKind) => {
    setKind(chosenKind)
    setTarget('')
  }

  const createRuleFromForm = async () => {
    await onCreateRule(buildRuleFromDraft({ kind, target, schedule }))
    onClose()
  }

  return (
    <ModalDialog title="Nova regra" locked={submitting} onDismiss={onClose}>
      <form className="stack" noValidate onSubmit={submitWith(createRuleFromForm)}>
        <SegmentedChoice
          legend="O que bloquear"
          options={KIND_OPTIONS}
          selectedChoice={kind}
          explanation={RULE_KIND_TEXTS[kind].appliesTo}
          onChoose={chooseKind}
        />
        <RuleTargetField kind={kind} target={target} onTargetChange={setTarget} />
        <ScheduleFields schedule={schedule} onScheduleChange={setSchedule} />
        <RuleFormActions
          submitLabel="Criar regra"
          submittingLabel="Criando…"
          submitting={submitting}
          errorMessage={errorMessage}
          onCancel={onClose}
        />
      </form>
    </ModalDialog>
  )
}
