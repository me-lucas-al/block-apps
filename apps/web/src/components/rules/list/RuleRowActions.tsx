import type { PendingRuleChange } from '@block-apps/core'
import type { Ref } from 'react'

type RuleRowActionsProps = {
  readonly ruleName: string
  readonly pendingChange: PendingRuleChange | undefined
  readonly busy: boolean
  readonly editButtonRef: Ref<HTMLButtonElement>
  readonly onEdit: () => void
  readonly onAskRemoval: () => void
  readonly onCancelRequest: () => void
}

export function RuleRowActions(props: RuleRowActionsProps) {
  const { ruleName, pendingChange, busy } = props

  return (
    <div className="rule__actions">
      {pendingChange?.kind !== 'delete' && (
        <button
          ref={props.editButtonRef}
          type="button"
          className="button button--text"
          aria-label={`Editar ${ruleName}`}
          aria-disabled={busy}
          onClick={props.onEdit}
        >
          Editar
        </button>
      )}
      {pendingChange ? (
        <button
          type="button"
          className="button button--text"
          aria-label={`Cancelar pedido de ${ruleName}`}
          aria-disabled={busy}
          onClick={props.onCancelRequest}
        >
          Cancelar pedido
        </button>
      ) : (
        <button
          type="button"
          className="button button--danger-text"
          aria-label={`Remover ${ruleName}`}
          aria-disabled={busy}
          onClick={props.onAskRemoval}
        >
          Remover
        </button>
      )}
    </div>
  )
}
