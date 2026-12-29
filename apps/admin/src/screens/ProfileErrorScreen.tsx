import { ErrorNotice } from '../components/feedback/ErrorNotice'
import { AuthCard } from '../components/layout/AuthCard'
import { useSignOut } from '../hooks/useSignOut'

type ProfileErrorScreenProps = {
  message: string
  onRetry: () => Promise<void>
}

export function ProfileErrorScreen({ message, onRetry }: ProfileErrorScreenProps) {
  const signOut = useSignOut()

  return (
    <AuthCard title="Não foi possível abrir o painel">
      <ErrorNotice message={message} />
      <button type="button" className="button" onClick={() => void onRetry()}>Tentar de novo</button>
      <button type="button" className="button button--text" onClick={() => void signOut()}>Sair</button>
    </AuthCard>
  )
}
