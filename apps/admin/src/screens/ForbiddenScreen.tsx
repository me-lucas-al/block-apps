import { AuthCard } from '../components/layout/AuthCard'
import { useSignOut } from '../hooks/useSignOut'

type ForbiddenScreenProps = {
  email: string
}

export function ForbiddenScreen({ email }: ForbiddenScreenProps) {
  const signOut = useSignOut()

  return (
    <AuthCard title="Acesso restrito">
      <p>
        A conta <strong>{email}</strong> não é de administrador. Use o aplicativo ou a extensão
        do Block Apps para gerenciar seus bloqueios.
      </p>
      <button type="button" className="button" onClick={() => void signOut()}>Sair</button>
    </AuthCard>
  )
}
