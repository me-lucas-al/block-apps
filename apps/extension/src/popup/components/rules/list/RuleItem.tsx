import { type BlockRule, type PendingRuleChange, describePendingChange, describeTimeWindow } from '@block-apps/core'
import { DayStrip } from '../schedule/DayStrip'

type RuleItemProps = {
  rule: BlockRule
  pendingChange: PendingRuleChange | undefined
  onRemove: (ruleId: string) => void
  onCancel: (changeId: string) => void
}

export function RuleItem({ rule, pendingChange, onRemove, onCancel }: RuleItemProps) {
  const cancelLabel = pendingChange?.kind === 'update' ? 'Cancelar alteração' : 'Cancelar remoção'

  return (
    <li className="rule">
      <div>
        <strong>{rule.target}</strong>
        {rule.mode === 'always' && <p className="rule__description">Sempre bloqueado</p>}
        {pendingChange && (
          <span className="badge badge--opening">{describePendingChange(pendingChange, new Date())}</span>
        )}
      </div>
      {pendingChange ? (
        <button type="button" className="button button--text" aria-label={`${cancelLabel} de ${rule.target}`} onClick={() => onCancel(pendingChange.id)}>
          {cancelLabel}
        </button>
      ) : (
        <button type="button" className="button button--danger-text" aria-label={`Remover ${rule.target}`} onClick={() => onRemove(rule.id)}>
          Remover
        </button>
      )}
      {rule.mode === 'schedule' && (
        <ul className="rule__schedule">
          {rule.windows.map((window) => (
            <li key={describeTimeWindow(window)}>
              <p className="rule__description">Liberado {describeTimeWindow(window)}</p>
              <DayStrip window={window} />
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}
