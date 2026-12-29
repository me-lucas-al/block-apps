import { radius, spacing } from '@block-apps/design'
import { Text, View } from 'react-native'
import { createThemedStyles } from '../../../../theme/createThemedStyles'
import { useTextStyles } from '../../../../theme/useTextStyles'

type EmptyRuleListProps = {
  title: string
  hint: string
}

export function EmptyRuleList({ title, hint }: EmptyRuleListProps) {
  const styles = useEmptyListStyles()
  const textStyles = useTextStyles()

  return (
    <View style={styles.empty}>
      <Text style={[textStyles.itemTitle, styles.centered]}>{title}</Text>
      <Text style={[textStyles.muted, styles.centered]}>{hint}</Text>
    </View>
  )
}

const useEmptyListStyles = createThemedStyles((colors) => ({
  empty: {
    gap: spacing.sm,
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.lg,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.controlLine,
    borderRadius: radius.card,
  },
  centered: { textAlign: 'center' },
}))
