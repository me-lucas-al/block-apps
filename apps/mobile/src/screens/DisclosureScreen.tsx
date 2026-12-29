import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { DisclosureSectionBlock } from '../components/disclosure/DisclosureSectionBlock'
import { Button } from '../components/ui/Button'
import type { ProtectionDisclosure } from '../ports/protection/ProtectionPort'
import { colors, spacing } from '../theme'

type DisclosureScreenProps = {
  disclosure: ProtectionDisclosure
  accepting: boolean
  failure: string | null
  onAccept: () => void
  onDecline: () => void
}

export function DisclosureScreen(props: DisclosureScreenProps) {
  const { disclosure, accepting, failure, onAccept, onDecline } = props

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text accessibilityRole="header" style={styles.title}>
        {disclosure.title}
      </Text>
      <Text style={styles.introduction}>{disclosure.introduction}</Text>
      {disclosure.sections.map((section) => (
        <DisclosureSectionBlock key={section.heading} section={section} />
      ))}
      {failure && (
        <Text accessibilityRole="alert" accessibilityLiveRegion="assertive" style={styles.failure}>
          {failure}
        </Text>
      )}
      <View style={styles.actions}>
        <Button size="large" label="Concordar e continuar" disabled={accepting} onPress={onAccept} />
        <Button
          size="large"
          label="Agora não"
          variant="secondary"
          disabled={accepting}
          onPress={onDecline}
        />
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { gap: spacing.large, paddingHorizontal: spacing.large, paddingVertical: 56 },
  title: { fontSize: 24, fontWeight: '700', color: colors.text },
  introduction: { fontSize: 16, lineHeight: 24, color: colors.text },
  failure: { fontSize: 16, color: colors.danger },
  actions: { gap: spacing.medium },
})
