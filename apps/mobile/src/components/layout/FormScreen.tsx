import { spacing } from '@block-apps/design'
import type { ReactNode } from 'react'
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useHardwareBack } from '../../hooks/navigation/useHardwareBack'
import { useScreenLayout } from '../../theme/useScreenLayout'
import { useTextStyles } from '../../theme/useTextStyles'
import { useThemeColors } from '../../theme/useThemeColors'
import { SystemIcon } from '../ui/SystemIcon'

type FormScreenProps = {
  title: string
  headerIcon?: ReactNode
  centered?: boolean
  onBack?: () => void
  children: ReactNode
}

export function FormScreen({ title, headerIcon, centered = false, onBack, children }: FormScreenProps) {
  const insets = useSafeAreaInsets()
  const layout = useScreenLayout()
  const textStyles = useTextStyles()
  const colors = useThemeColors()
  useHardwareBack(onBack)

  return (
    <KeyboardAvoidingView behavior="padding" keyboardVerticalOffset={insets.top} style={styles.screen}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={[styles.content, layout.containerStyle, centered && styles.centered]}
        keyboardShouldPersistTaps="handled"
      >
        {headerIcon}
        {!centered && onBack ? (
          <View style={styles.topBar}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Voltar"
              onPress={onBack}
              style={styles.backButton}
            >
              <SystemIcon name="arrow-left" size={22} color={colors.ink} />
            </Pressable>
            <Text accessibilityRole="header" style={[textStyles.screenTitle, styles.titleFlex]}>
              {title}
            </Text>
          </View>
        ) : (
          <Text accessibilityRole="header" style={textStyles.screenTitle}>
            {title}
          </Text>
        )}
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flexGrow: 1, gap: spacing.lg, paddingVertical: spacing.xl },
  centered: { justifyContent: 'center' },
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 46 },
  backButton: {
    minWidth: 44,
    minHeight: 44,
    marginLeft: -10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleFlex: { flex: 1 },
})
