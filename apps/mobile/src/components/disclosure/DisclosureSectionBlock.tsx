import { spacing } from '@block-apps/design'
import { StyleSheet, Text, View } from 'react-native'
import type { DisclosureSection } from '../../ports/protection/ProtectionPort'
import { useTextStyles } from '../../theme/useTextStyles'

type DisclosureSectionBlockProps = {
  section: DisclosureSection
}

export function DisclosureSectionBlock({ section }: DisclosureSectionBlockProps) {
  const textStyles = useTextStyles()

  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={textStyles.sectionTitle}>
        {section.heading}
      </Text>
      {section.paragraphs.map((paragraph) => (
        <Text key={paragraph} style={textStyles.body}>
          {paragraph}
        </Text>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm },
})
