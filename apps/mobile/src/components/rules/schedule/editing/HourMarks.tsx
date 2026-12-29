import { fontSize } from '@block-apps/design'
import { Text, View } from 'react-native'
import { createThemedStyles } from '../../../../theme/createThemedStyles'

const HOUR_MARKS = ['0h', '6h', '12h', '18h', '24h']
const LARGEST_MARK_SCALE = 1.5

export function HourMarks() {
  const styles = useHourMarkStyles()

  return (
    <View style={styles.marks} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      {HOUR_MARKS.map((hourMark) => (
        <Text key={hourMark} maxFontSizeMultiplier={LARGEST_MARK_SCALE} style={styles.mark}>
          {hourMark}
        </Text>
      ))}
    </View>
  )
}

const useHourMarkStyles = createThemedStyles((colors) => ({
  marks: { flexDirection: 'row', justifyContent: 'space-between' },
  mark: { fontSize: fontSize.caption, color: colors.mutedInk },
}))
