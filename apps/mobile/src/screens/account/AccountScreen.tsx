import { spacing } from '@block-apps/design'
import { StyleSheet, Text, View } from 'react-native'
import { RuleProtectionSection } from '../../components/account/rule-protection/RuleProtectionSection'
import { FormScreen } from '../../components/layout/FormScreen'
import { Button } from '../../components/ui/button/Button'
import { useDeleteAccount } from '../../hooks/session/useDeleteAccount'
import { useSignOut } from '../../hooks/session/useSignOut'
import { useCardStyles } from '../../theme/useCardStyles'
import { useTextStyles } from '../../theme/useTextStyles'

type AccountScreenProps = {
  email: string
  onBack: () => void
}

export function AccountScreen({ email, onBack }: AccountScreenProps) {
  const signOut = useSignOut()
  const { deleting, askToDeleteAccount } = useDeleteAccount()
  const cardStyles = useCardStyles()
  const textStyles = useTextStyles()

  return (
    <FormScreen title="Conta" onBack={onBack}>
      <View style={cardStyles.card}>
        <View style={styles.identity}>
          <Text style={textStyles.muted}>Você entrou como</Text>
          <Text style={textStyles.itemTitle}>{email}</Text>
        </View>
        <Button label="Sair" variant="secondary" disabled={deleting} onPress={() => void signOut()} />
      </View>
      <RuleProtectionSection />
      <Button
        label={deleting ? 'Excluindo…' : 'Excluir conta'}
        variant="danger"
        busy={deleting}
        onPress={askToDeleteAccount}
      />
      <Button label="Voltar" variant="secondary" onPress={onBack} />
    </FormScreen>
  )
}

const styles = StyleSheet.create({
  identity: { gap: spacing.xs },
})
