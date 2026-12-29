import type { PendingRuleChange } from '@block-apps/core'
import { Button } from '../../ui/button/Button'

type RuleRemovalButtonProps = {
  ruleId: string
  ruleLabel: string
  pendingChange: PendingRuleChange | undefined
  onRemove: (ruleId: string) => void
  onCancel: (ruleId: string) => void
}

export function RuleRemovalButton(props: RuleRemovalButtonProps) {
  const { ruleId, ruleLabel, pendingChange, onRemove, onCancel } = props

  if (!pendingChange) {
    return (
      <Button
        label="Remover"
        accessibilityLabel={`Remover ${ruleLabel}`}
        variant="danger"
        onPress={() => onRemove(ruleId)}
      />
    )
  }

  const cancelLabel = pendingChange.kind === 'update' ? 'Cancelar alteração' : 'Cancelar remoção'
  return (
    <Button
      label={cancelLabel}
      accessibilityLabel={`${cancelLabel} de ${ruleLabel}`}
      variant="secondary"
      onPress={() => onCancel(ruleId)}
    />
  )
}
