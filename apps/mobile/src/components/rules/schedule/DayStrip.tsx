import { type TimeWindow, buildDaySegments } from '@block-apps/core'
import { radius } from '@block-apps/design'
import { View } from 'react-native'
import { createThemedStyles } from '../../../theme/createThemedStyles'

const MINUTES_PER_DAY = 24 * 60

type DayStripProps = {
  window: Pick<TimeWindow, 'start' | 'end'>
}

function toDayPercentage(minutes: number): `${number}%` {
  return `${(minutes / MINUTES_PER_DAY) * 100}%`
}

export function DayStrip({ window }: DayStripProps) {
  const styles = useDayStripStyles()
  const openSegments = window.start && window.end ? buildDaySegments(window) : []

  return (
    <View style={styles.strip} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      {openSegments.map(({ startMinute, endMinute }) => (
        <View
          key={startMinute}
          testID="open-segment"
          style={[
            styles.opening,
            { left: toDayPercentage(startMinute), width: toDayPercentage(endMinute - startMinute) },
          ]}
        />
      ))}
    </View>
  )
}

const useDayStripStyles = createThemedStyles((colors) => ({
  strip: { height: 10, borderRadius: radius.pill, overflow: 'hidden', backgroundColor: colors.blocked },
  opening: { position: 'absolute', top: 0, bottom: 0, backgroundColor: colors.opening },
}))
