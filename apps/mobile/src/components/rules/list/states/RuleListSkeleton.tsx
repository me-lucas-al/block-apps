import { radius, spacing } from '@block-apps/design'
import { View } from 'react-native'
import { createThemedStyles } from '../../../../theme/createThemedStyles'

const PLACEHOLDER_ROWS = ['first', 'second', 'third']

export function RuleListSkeleton() {
  const styles = useSkeletonStyles()

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Carregando suas regras…"
      style={styles.rows}
    >
      {PLACEHOLDER_ROWS.map((placeholderRow) => (
        <View key={placeholderRow} style={styles.row} />
      ))}
    </View>
  )
}

const useSkeletonStyles = createThemedStyles((colors) => ({
  rows: { gap: spacing.md },
  row: { height: 72, borderRadius: radius.card, backgroundColor: colors.sunken },
}))
