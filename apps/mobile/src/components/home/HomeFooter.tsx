import { spacing } from '@block-apps/design'
import { View } from 'react-native'
import { createThemedStyles } from '../../theme/createThemedStyles'
import { Button } from '../ui/button/Button'

type HomeFooterProps = {
  addLabel: string
  onAdd: () => void
}

export function HomeFooter({ addLabel, onAdd }: HomeFooterProps) {
  const styles = useHomeFooterStyles()

  return (
    <View style={styles.footer}>
      <Button label={addLabel} onPress={onAdd} />
    </View>
  )
}

const useHomeFooterStyles = createThemedStyles((colors) => ({
  footer: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
}))
