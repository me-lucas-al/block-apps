import { spacing } from '@block-apps/design'
import { ScrollView, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { DisclosureSectionBlock } from '../components/disclosure/DisclosureSectionBlock'
import { Button } from '../components/ui/button/Button'
import { Notice } from '../components/ui/Notice'
import type { ProtectionDisclosure } from '../ports/protection/ProtectionPort'
import { createThemedStyles } from '../theme/createThemedStyles'
import { useTextStyles } from '../theme/useTextStyles'

type DisclosureScreenProps = {
  disclosure: ProtectionDisclosure
  accepting: boolean
  failure: string | null
  onAccept: () => void
  onDecline: () => void
}

export function DisclosureScreen(props: DisclosureScreenProps) {
  const { disclosure, accepting, failure, onAccept, onDecline } = props
  const styles = useDisclosureStyles()
  const textStyles = useTextStyles()
  const insets = useSafeAreaInsets()
  const safeAreaPadding = {
    paddingTop: insets.top + spacing.xl,
    paddingBottom: insets.bottom + spacing.xl,
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={[styles.content, safeAreaPadding]}>
      <Text accessibilityRole="header" style={textStyles.screenTitle}>
        {disclosure.title}
      </Text>
      <Text style={textStyles.body}>{disclosure.introduction}</Text>
      {disclosure.sections.map((section) => (
        <DisclosureSectionBlock key={section.heading} section={section} />
      ))}
      <Notice tone="danger" message={failure} />
      <View style={styles.actions}>
        <Button label="Concordar e continuar" disabled={accepting} onPress={onAccept} />
        <Button label="Agora não" variant="secondary" disabled={accepting} onPress={onDecline} />
      </View>
    </ScrollView>
  )
}

const useDisclosureStyles = createThemedStyles((colors) => ({
  screen: { flex: 1, backgroundColor: colors.canvas },
  content: { gap: spacing.xl, paddingHorizontal: spacing.lg },
  actions: { gap: spacing.md },
}))
