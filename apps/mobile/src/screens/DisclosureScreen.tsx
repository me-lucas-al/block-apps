import { spacing } from '@block-apps/design'
import { ScrollView, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { DisclosureSectionBlock } from '../components/disclosure/DisclosureSectionBlock'
import { BrandMark } from '../components/ui/BrandMark'
import { Button } from '../components/ui/button/Button'
import { Notice } from '../components/ui/Notice'
import type { ProtectionDisclosure } from '../ports/protection/ProtectionPort'
import { createThemedStyles } from '../theme/createThemedStyles'
import { useScreenLayout } from '../theme/useScreenLayout'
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
  const layout = useScreenLayout()
  const textStyles = useTextStyles()
  const insets = useSafeAreaInsets()
  const safeFrame = { paddingTop: insets.top, paddingBottom: insets.bottom }

  return (
    <View style={[styles.screen, safeFrame]}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={[styles.content, layout.containerStyle]}
      >
        <BrandMark size={44} />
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
          <Button label="Agora não" variant="ghost" disabled={accepting} onPress={onDecline} />
        </View>
      </ScrollView>
    </View>
  )
}

const useDisclosureStyles = createThemedStyles((colors) => ({
  screen: { flex: 1, backgroundColor: colors.canvas },
  content: { gap: spacing.xl, paddingVertical: spacing.xl },
  actions: { gap: spacing.sm },
}))
