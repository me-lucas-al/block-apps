import type { BlockGroup, BlockRule } from '@block-apps/core'
import { Text, View } from 'react-native'
import { createThemedStyles } from '../../theme/createThemedStyles'
import { fontFamily } from '../../theme/fonts'
import { useTextStyles } from '../../theme/useTextStyles'
import { DayTimeline24h } from './DayTimeline24h'
import { summarizeHomeStatus } from './summarizeHomeStatus'

type StatusHeroBlockProps = {
  rules: readonly BlockRule[]
  groups: readonly BlockGroup[]
  labelForRule: (rule: BlockRule) => string
  now?: Date
}

export function StatusHeroBlock({ rules, groups, labelForRule, now }: StatusHeroBlockProps) {
  const styles = useHeroStyles()
  const textStyles = useTextStyles()
  const summary = summarizeHomeStatus(rules, groups, labelForRule, now)

  return (
    <View style={styles.hero}>
      <Text style={textStyles.heroTitle}>{summary.headline}</Text>
      {summary.nextOpening && (
        <Text style={styles.nextText}>
          {summary.nextOpening.prefix}
          <Text style={styles.nextHighlight}>{summary.nextOpening.highlight}</Text>
          {summary.nextOpening.suffix}
        </Text>
      )}
      <DayTimeline24h openingSegments={summary.openingSegments} nowMinute={summary.nowMinute} />
    </View>
  )
}

const useHeroStyles = createThemedStyles((colors) => ({
  hero: {
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  nextText: {
    marginTop: 8,
    fontFamily: fontFamily.body,
    fontSize: 13.5,
    lineHeight: 19,
    color: colors.mutedInk,
  },
  nextHighlight: {
    fontFamily: fontFamily.bodySemi,
    fontWeight: '600',
    color: colors.onOpeningSoft,
  },
}))
