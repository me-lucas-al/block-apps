import type { DaySegment } from '@block-apps/core'
import { Text, View } from 'react-native'
import { createThemedStyles } from '../../theme/createThemedStyles'
import { fontFamily } from '../../theme/fonts'

const MINUTES_PER_DAY = 24 * 60
const TICKS = ['0h', '6h', '12h', '18h', '24h'] as const

type DayTimeline24hProps = {
  openingSegments: readonly DaySegment[]
  nowMinute: number
}

function percentOfDay(minute: number): `${number}%` {
  const clamped = Math.max(0, Math.min(MINUTES_PER_DAY, minute))
  return `${Number(((clamped / MINUTES_PER_DAY) * 100).toFixed(2))}%`
}

export function DayTimeline24h({ openingSegments, nowMinute }: DayTimeline24hProps) {
  const styles = useTimelineStyles()

  return (
    <View style={styles.wrapper}>
      <View style={styles.track} testID="timeline-24h">
        {openingSegments.map((segment, index) => (
          <View
            key={`${segment.startMinute}-${segment.endMinute}-${index}`}
            testID="timeline-open-segment"
            style={[
              styles.openBar,
              {
                left: percentOfDay(segment.startMinute),
                width: percentOfDay(segment.endMinute - segment.startMinute),
              },
            ]}
          />
        ))}
        <View style={[styles.nowMark, { left: percentOfDay(nowMinute) }]} testID="timeline-now" />
      </View>
      <View style={styles.ticks}>
        {TICKS.map((tick) => (
          <Text key={tick} style={styles.tickText}>
            {tick}
          </Text>
        ))}
      </View>
    </View>
  )
}

const useTimelineStyles = createThemedStyles((colors) => ({
  wrapper: { marginTop: 18 },
  track: {
    position: 'relative',
    height: 8,
    borderRadius: 999,
    backgroundColor: colors.timelineTrack,
  },
  openBar: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    borderRadius: 2,
    backgroundColor: colors.opening,
  },
  nowMark: {
    position: 'absolute',
    top: -3,
    bottom: -3,
    width: 2.5,
    borderRadius: 2,
    backgroundColor: colors.timelineNow,
  },
  ticks: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  tickText: {
    fontFamily: fontFamily.bodyMedium,
    fontSize: 11.5,
    includeFontPadding: false,
    color: colors.mutedInk,
  },
}))
