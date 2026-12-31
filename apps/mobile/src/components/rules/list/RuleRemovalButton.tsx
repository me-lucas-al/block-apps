import type { PendingRuleChange } from '@block-apps/core'
import { Pressable } from 'react-native'
import { createThemedStyles } from '../../../theme/createThemedStyles'
import { useThemeColors } from '../../../theme/useThemeColors'
import { Button } from '../../ui/button/Button'
import { SystemIcon } from '../../ui/SystemIcon'

type RuleRemovalButtonProps = {
  ruleId: string
  ruleLabel: string
  pendingChange: PendingRuleChange | undefined
  onRemove: (ruleId: string) => void
  onCancel: (ruleId: string) => void
}

export function RuleRemovalButton(props: RuleRemovalButtonProps) {
  const { ruleId, ruleLabel, pendingChange, onRemove, onCancel } = props
  const colors = useThemeColors()
  const styles = useRemovalStyles()

  if (!pendingChange) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Remover ${ruleLabel}`}
        onPress={() => onRemove(ruleId)}
        style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
      >
        <SystemIcon name="trash-can-outline" size={20} color={colors.mutedInk} />
      </Pressable>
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

const useRemovalStyles = createThemedStyles((colors) => ({
  iconButton: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  pressed: { backgroundColor: colors.sunken },
}))
