import { spacing } from '@block-apps/design'
import { StyleSheet, Text, View } from 'react-native'
import { useTextStyles } from '../../theme/useTextStyles'
import { Button } from '../ui/button/Button'

type HomeHeaderProps = {
  onOpenAccount: () => void
}

export function HomeHeader({ onOpenAccount }: HomeHeaderProps) {
  const textStyles = useTextStyles()

  return (
    <View style={styles.header}>
      <Text accessibilityRole="header" style={textStyles.screenTitle}>
        Block Apps
      </Text>
      <Button label="Conta" variant="secondary" onPress={onOpenAccount} />
    </View>
  )
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
})
