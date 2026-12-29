import type { BlockRule, PendingRuleChange, RuleSchedule } from '@block-apps/core'
import { useState } from 'react'
import { useFormSubmission } from '../../../hooks/useFormSubmission'
import { describeScheduleForecast } from '../../../rules/changes/describeScheduleForecast'
import { startScheduleFromRule } from '../../../rules/drafts/initialSchedule'
import { describeRuleFailure } from '../../../rules/failures/describeRuleFailure'
import { describeRuleTarget } from '../../../rules/texts/describeRuleTarget'
import { ModalDialog } from '../../feedback/ModalDialog'
import { ScheduleFields } from '../schedule/ScheduleFields'
import { RuleFormActions } from './RuleFormActions'

type EditScheduleDialogProps = {
  readonly rule: BlockRule
  readonly pendingChange: PendingRuleChange | undefined
  readonly onSaveSchedule: (schedule: RuleSchedule) => Promise<void>
  readonly onClose: () => void
}

export function EditScheduleDialog(props: EditScheduleDialogProps) {
  const { rule, pendingChange, onSaveSchedule, onClose } = props
  const [schedule, setSchedule] = useState(() => startScheduleFromRule(rule))
  const { submitting, errorMessage, submitWith } = useFormSubmission(describeRuleFailure)

  const saveEditedSchedule = async () => {
    await onSaveSchedule(schedule)
    onClose()
  }

  return (
    <ModalDialog title={`Editar ${describeRuleTarget(rule)}`} locked={submitting} onDismiss={onClose}>
      <form className="stack" noValidate onSubmit={submitWith(saveEditedSchedule)}>
        {pendingChange && (
          <p className="notice notice--warning">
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
          submittingLabel="Salvando…"
          submitting={submitting}
          errorMessage={errorMessage}
          onCancel={onClose}
        />
      </form>
    </ModalDialog>
  )
}
