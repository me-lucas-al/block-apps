import { spacing } from '@block-apps/design'
import { View } from 'react-native'
import { createThemedStyles } from '../../theme/createThemedStyles'
import { useScreenLayout } from '../../theme/useScreenLayout'
import { Button } from '../ui/button/Button'

type HomeFooterProps = {
  addLabel: string
  onAdd: () => void
  hideTopBorder?: boolean
}

export function HomeFooter({ addLabel, onAdd, hideTopBorder = false }: HomeFooterProps) {
  const styles = useHomeFooterStyles()
  const layout = useScreenLayout()

  return (
    <View style={[styles.footer, !hideTopBorder && styles.topBorder]}>
      <View style={layout.containerStyle}>
        <Button label={addLabel} onPress={onAdd} />
      </View>
    </View>
  )
}

const useHomeFooterStyles = createThemedStyles((colors) => ({
  footer: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    backgroundColor: colors.canvas,
  },
  topBorder: {
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
}))
