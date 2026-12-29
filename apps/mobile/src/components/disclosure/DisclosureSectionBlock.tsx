import { StyleSheet, Text, View } from 'react-native'
import type { DisclosureSection } from '../../ports/protection/ProtectionPort'
import { colors, spacing } from '../../theme'

type DisclosureSectionBlockProps = {
  section: DisclosureSection
}

export function DisclosureSectionBlock({ section }: DisclosureSectionBlockProps) {
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.heading}>
        {section.heading}
      </Text>
      {section.paragraphs.map((paragraph) => (
        <Text key={paragraph} style={styles.paragraph}>
          {paragraph}
        </Text>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  section: { gap: spacing.small },
  heading: { fontSize: 18, fontWeight: '700', color: colors.text },
  paragraph: { fontSize: 16, lineHeight: 24, color: colors.text },
})
