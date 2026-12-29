import { spacing } from '@block-apps/design'
import type { ReactNode } from 'react'
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useHardwareBack } from '../../hooks/navigation/useHardwareBack'
import { useTextStyles } from '../../theme/useTextStyles'

type FormScreenProps = {
  title: string
  centered?: boolean
  onBack?: () => void
  children: ReactNode
}

export function FormScreen({ title, centered = false, onBack, children }: FormScreenProps) {
  const insets = useSafeAreaInsets()
  const textStyles = useTextStyles()
  useHardwareBack(onBack)

  return (
    <KeyboardAvoidingView behavior="padding" keyboardVerticalOffset={insets.top} style={styles.screen}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={[styles.content, centered && styles.centered]}
        keyboardShouldPersistTaps="handled"
      >
        <Text accessibilityRole="header" style={textStyles.screenTitle}>
          {title}
        </Text>
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flexGrow: 1, gap: spacing.lg, padding: spacing.lg },
  centered: { justifyContent: 'center' },
})
