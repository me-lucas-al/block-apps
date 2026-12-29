import type { BlockRule, PendingRuleChange } from '@block-apps/core'
import { useRef, useState } from 'react'
import type { RuleChanges } from '../../../hooks/rules/useRuleChanges'
import { useBusyAction } from '../../../hooks/interaction/useBusyAction'
import { useFocusReturn } from '../../../hooks/interaction/useFocusReturn'
import { describeRuleTarget } from '../../../rules/texts/describeRuleTarget'
import { EditScheduleForm } from '../form/EditScheduleForm'
import { ConfirmRemovalDialog } from './ConfirmRemovalDialog'
import { RuleRowActions } from './RuleRowActions'
import { RuleSummary } from './RuleSummary'

type RuleRowProps = {
  readonly rule: BlockRule
  readonly pendingChange: PendingRuleChange | undefined
  readonly now: Date
  readonly ruleChanges: RuleChanges
}

export function RuleRow({ rule, pendingChange, now, ruleChanges }: RuleRowProps) {
  const [editing, setEditing] = useState(false)
  const [confirmingRemoval, setConfirmingRemoval] = useState(false)
  const { busy, startUnlessBusy } = useBusyAction()
  const editButtonRef = useFocusReturn<HTMLButtonElement>(editing)
  const nameRef = useRef<HTMLHeadingElement>(null)
  const ruleName = describeRuleTarget(rule)

  const changeRuleThenFocusName = (changeRule: () => Promise<void>) =>
    void startUnlessBusy(async () => {
      await changeRule()
      nameRef.current?.focus()
    })

  const openEditForm = () => {
    ruleChanges.dismissNotice()
    setEditing(true)
  }

  if (editing) {
    return (
      <li className="rule-row">
        <EditScheduleForm
          rule={rule}
          pendingChange={pendingChange}
          onSaveSchedule={(schedule) => ruleChanges.saveSchedule(rule, schedule, pendingChange)}
          onClose={() => setEditing(false)}
        />
      </li>
    )
  }

  return (
    <li className="rule-row" aria-busy={busy}>
      <RuleSummary rule={rule} pendingChange={pendingChange} now={now} nameRef={nameRef} />
      <RuleRowActions
        ruleName={ruleName}
        pendingChange={pendingChange}
        busy={busy}
        editButtonRef={editButtonRef}
        onEdit={() => !busy && openEditForm()}
        onAskRemoval={() => !busy && setConfirmingRemoval(true)}
        onCancelRequest={() => changeRuleThenFocusName(() => ruleChanges.cancelRequest(rule))}
      />
      {confirmingRemoval && (
        <ConfirmRemovalDialog
          question={`Remover a regra de ${ruleName}?`}
          confirmLabel="Pedir remoção"
          onConfirm={() => changeRuleThenFocusName(() => ruleChanges.requestRemoval(rule))}
          onClose={() => setConfirmingRemoval(false)}
        />
      )}
    </li>
  )
}
