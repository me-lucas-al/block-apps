import { View } from 'react-native'
import { createThemedStyles } from '../../../theme/createThemedStyles'

export type StatusTone = 'active' | 'inactive' | 'pending'

export function StatusIcon({ tone }: { tone: StatusTone }) {
  const styles = useStatusIconStyles()

  return (
    <View style={styles.frame} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      {tone === 'active' && <View style={styles.check} />}
      {tone === 'inactive' && <View style={styles.ring} />}
      {tone === 'pending' && <View style={styles.exclamationStem} />}
      {tone === 'pending' && <View style={styles.exclamationDot} />}
    </View>
  )
}

const useStatusIconStyles = createThemedStyles((colors) => ({
  frame: { width: 14, height: 14, alignItems: 'center', justifyContent: 'center' },
  check: {
    width: 6,
    height: 11,
    marginBottom: 3,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderColor: colors.onPrimarySoft,
    transform: [{ rotate: '45deg' }],
  },
  ring: { width: 11, height: 11, borderRadius: 6, borderWidth: 2, borderColor: colors.ink },
  exclamationStem: { width: 3, height: 7, borderRadius: 1, backgroundColor: colors.onOpeningSoft },
  exclamationDot: { width: 3, height: 3, marginTop: 2, borderRadius: 2, backgroundColor: colors.onOpeningSoft },
}))
