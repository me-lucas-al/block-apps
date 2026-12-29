import { fontSize, radius, spacing } from '@block-apps/design'
import type { ReactNode } from 'react'
import { Text, View } from 'react-native'
import { createThemedStyles } from '../../theme/createThemedStyles'

type NoticeProps = {
  message: string | null
  tone?: 'neutral' | 'warning' | 'danger'
  children?: ReactNode
}

export function Notice({ message, tone = 'neutral', children }: NoticeProps) {
  const styles = useNoticeStyles()
  if (!message) return null

  return (
    <View style={[styles.notice, styles[tone]]}>
      <Text
        accessibilityRole={tone === 'danger' ? 'alert' : 'text'}
        accessibilityLiveRegion={tone === 'danger' ? 'assertive' : 'polite'}
        style={[styles.message, styles[`${tone}Message`]]}
      >
        {message}
      </Text>
      {children}
    </View>
  )
}

const useNoticeStyles = createThemedStyles((colors) => ({
  notice: { gap: spacing.sm, padding: spacing.md, borderRadius: radius.control },
  neutral: { backgroundColor: colors.sunken },
  warning: { backgroundColor: colors.openingSoft },
  danger: { backgroundColor: colors.dangerSoft },
  message: { fontSize: fontSize.label, lineHeight: 20 },
  neutralMessage: { color: colors.ink },
  warningMessage: { color: colors.onOpeningSoft },
  dangerMessage: { color: colors.onDangerSoft },
}))
