import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { ProfilePhotoCard } from '../../components/account/ProfilePhotoCard'
import { RuleProtectionSection } from '../../components/account/rule-protection/RuleProtectionSection'
import { FormScreen } from '../../components/layout/FormScreen'
import { ProtectionStatus } from '../../components/protection/ProtectionStatus'
import { SystemIcon } from '../../components/ui/SystemIcon'
import { useDeleteAccount } from '../../hooks/session/useDeleteAccount'
import { useSignOut } from '../../hooks/session/useSignOut'
import { createThemedStyles } from '../../theme/createThemedStyles'
import { useScreenLayout } from '../../theme/useScreenLayout'
import { useTextStyles } from '../../theme/useTextStyles'
import { useThemeColors } from '../../theme/useThemeColors'

type AccountScreenProps = {
  email: string
  onBack?: () => void
}

export function AccountScreen({ email, onBack }: AccountScreenProps) {
  const signOut = useSignOut()
  const { deleting, askToDeleteAccount } = useDeleteAccount()
  const layout = useScreenLayout()
  const textStyles = useTextStyles()
  const colors = useThemeColors()
  const styles = useAccountStyles()

  const body = (
    <>
      <ProfilePhotoCard email={email} />
      <View style={layoutStyles.section}>
        <Text style={textStyles.sectionTitle}>Segurança do aparelho</Text>
        <View style={styles.dividerRow}>
          <ProtectionStatus scope="optional" />
        </View>
        <RuleProtectionSection />
      </View>

      <View style={layoutStyles.section}>
        <Text style={textStyles.sectionTitle}>Conta</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Sair da conta"
          disabled={deleting}
          onPress={() => void signOut()}
          style={({ pressed }) => [styles.row, styles.dividerRow, pressed && styles.pressed]}
        >
          <SystemIcon name="logout" size={21} color={colors.mutedInk} />
          <View style={layoutStyles.texts}>
            <Text style={textStyles.itemTitle}>Sair da conta</Text>
          </View>
          <SystemIcon name="chevron-right" size={18} color={colors.mutedInk} />
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Excluir conta"
          disabled={deleting}
          onPress={askToDeleteAccount}
          style={({ pressed }) => [styles.row, pressed && styles.pressed]}
        >
          <SystemIcon name="trash-can-outline" size={21} color={colors.danger} />
          <View style={layoutStyles.texts}>
            <Text style={[textStyles.itemTitle, { color: colors.danger }]}>
              {deleting ? 'Excluindo conta…' : 'Excluir conta'}
            </Text>
            <Text style={textStyles.muted}>Apaga regras e libera bloqueios</Text>
          </View>
          <SystemIcon name="chevron-right" size={18} color={colors.mutedInk} />
        </Pressable>
      </View>
    </>
  )

  if (onBack) return <FormScreen title="Perfil" onBack={onBack}>{body}</FormScreen>

  return (
    <ScrollView style={layoutStyles.screen} contentContainerStyle={[layoutStyles.content, layout.containerStyle]}>
      <View style={layoutStyles.top}>
        <Text accessibilityRole="header" style={textStyles.screenTitle}>
          Perfil
        </Text>
      </View>
      {body}
    </ScrollView>
  )
}

const layoutStyles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flexGrow: 1, gap: 22, paddingVertical: 24 },
  top: { minHeight: 46, justifyContent: 'center' },
  section: { gap: 4, marginTop: 4 },
  texts: { flex: 1, minWidth: 0, gap: 3 },
})

const useAccountStyles = createThemedStyles((colors) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 62, paddingVertical: 14 },
  dividerRow: { borderBottomWidth: 1, borderBottomColor: colors.line },
  pressed: { opacity: 0.7 },
}))
