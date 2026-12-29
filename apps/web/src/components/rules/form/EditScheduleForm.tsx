import type { BlockRule, PendingRuleChange, RuleSchedule } from '@block-apps/core'
import { useEffect, useRef, useState } from 'react'
import { useFormSubmission } from '../../../hooks/useFormSubmission'
import { describeScheduleForecast } from '../../../rules/changes/describeScheduleForecast'
import { startScheduleFromRule } from '../../../rules/drafts/initialSchedule'
import { describeRuleFailure } from '../../../rules/failures/describeRuleFailure'
import { describeRuleTarget } from '../../../rules/texts/describeRuleTarget'
import { ScheduleFields } from '../schedule/ScheduleFields'
import { RuleFormActions } from './RuleFormActions'

type EditScheduleFormProps = {
  readonly rule: BlockRule
  readonly pendingChange: PendingRuleChange | undefined
  readonly onSaveSchedule: (schedule: RuleSchedule) => Promise<void>
  readonly onClose: () => void
}

export function EditScheduleForm(props: EditScheduleFormProps) {
  const { rule, pendingChange, onSaveSchedule, onClose } = props
  const [schedule, setSchedule] = useState(() => startScheduleFromRule(rule))
  const { submitting, errorMessage, submitWith } = useFormSubmission(describeRuleFailure)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => headingRef.current?.focus(), [])

  const saveEditedSchedule = async () => {
    await onSaveSchedule(schedule)
    onClose()
  }

  return (
    <form className="rule-form" noValidate onSubmit={submitWith(saveEditedSchedule)}>
      <h3 ref={headingRef} tabIndex={-1}>
        Editar {describeRuleTarget(rule)}
      </h3>
      {pendingChange && (
        <p className="field-hint">
          Já há uma mudança em espera. Se você liberar mais horários, o novo pedido toma o lugar dela e a
          espera recomeça.
        </p>
      )}
      <ScheduleFields schedule={schedule} onScheduleChange={setSchedule} />
      <p role="status" className="forecast">
        {describeScheduleForecast(rule, schedule)}
      </p>
      <RuleFormActions
        submitLabel="Salvar mudança"
        submitting={submitting}
        errorMessage={errorMessage}
        onCancel={onClose}
      />
    </form>
  )
}
