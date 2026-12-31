import { RuleProtectionSection } from '../../components/account/rule-protection/RuleProtectionSection'
import { ProfilePhotoCard } from '../../components/account/ProfilePhotoCard'
import { FormScreen } from '../../components/layout/FormScreen'
import { ProtectionStatus } from '../../components/protection/ProtectionStatus'
import { Button } from '../../components/ui/button/Button'
import { useDeleteAccount } from '../../hooks/session/useDeleteAccount'
import { useSignOut } from '../../hooks/session/useSignOut'

type AccountScreenProps = {
  email: string
  onBack: () => void
}

export function AccountScreen({ email, onBack }: AccountScreenProps) {
  const signOut = useSignOut()
  const { deleting, askToDeleteAccount } = useDeleteAccount()

  return (
    <FormScreen title="Perfil" onBack={onBack}>
      <ProfilePhotoCard email={email} />
      <ProtectionStatus scope="optional" />
      <RuleProtectionSection />
      <Button label="Sair" variant="secondary" disabled={deleting} onPress={() => void signOut()} />
      <Button
        label={deleting ? 'Excluindo…' : 'Excluir conta'}
        variant="danger"
        busy={deleting}
        onPress={askToDeleteAccount}
      />
      <Button label="Voltar" variant="ghost" onPress={onBack} />
    </FormScreen>
  )
}
