import { Text, View } from 'react-native'
import { useCardStyles } from '../../theme/useCardStyles'
import { useTextStyles } from '../../theme/useTextStyles'
import { Button } from '../ui/button/Button'
import { StatusBadge } from '../ui/status/StatusBadge'

type ProtectionRowProps = {
  title: string
  description: string
  active: boolean
  actionLabel: string
  onAction: () => void
}

export function ProtectionRow(props: ProtectionRowProps) {
  const { title, description, active, actionLabel, onAction } = props
  const cardStyles = useCardStyles()
  const textStyles = useTextStyles()

  return (
    <View style={cardStyles.row}>
      <View style={cardStyles.rowTexts}>
        <Text style={textStyles.itemTitle}>{title}</Text>
        <Text style={textStyles.muted}>{description}</Text>
        <StatusBadge tone={active ? 'active' : 'pending'} label={active ? 'Funcionando' : 'Falta ativar'} />
      </View>
      {!active && (
        <Button label={actionLabel} accessibilityLabel={`${actionLabel}: ${title}`} onPress={onAction} />
      )}
    </View>
  )
}
