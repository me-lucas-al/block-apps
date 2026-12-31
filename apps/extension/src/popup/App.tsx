import { LoginForm } from './components/auth/LoginForm'
import { RuleProtectionPromptModal } from './components/account/rule-protection/RuleProtectionPromptModal'
import { AccountMenu } from './components/layout/AccountMenu'
import { BrandName } from './components/layout/BrandName'
import { RulesPanel } from './components/rules/list/RulesPanel'
import { HostAccessWarning } from './components/status/HostAccessWarning'
import { IncognitoWarning } from './components/status/IncognitoWarning'
import { useRefreshRulesWhenSignedIn } from './hooks/useRefreshRulesWhenSignedIn'
import { useSessionEmail } from './hooks/useSessionEmail'
import { useSessionSync } from './hooks/useSessionSync'

export function App() {
  useSessionSync()
  const { email, loading } = useSessionEmail()
  useRefreshRulesWhenSignedIn(email)

  if (loading) return <p className="popup muted" role="status">Carregando…</p>
  if (!email) {
    return (
      <main className="popup">
        <BrandName />
        <LoginForm />
      </main>
    )
  }

  return (
    <main className="popup">
      <header className="popup__header">
        <BrandName />
        <AccountMenu email={email} />
      </header>
      <HostAccessWarning />
      <IncognitoWarning />
      <RuleProtectionPromptModal />
      <RulesPanel />
    </main>
  )
}
