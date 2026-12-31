import { FormErrorMessage } from '../../../../components/forms/FormErrorMessage'
import { useRuleProtectionStatus } from '../../../../hooks/useRuleProtection'
import { EnableRuleProtectionForm } from './EnableRuleProtectionForm'
import { ManageRuleProtection } from './ManageRuleProtection'

export function RuleProtectionSection() {
  const { status, loading, errorMessage, ruleProtection } = useRuleProtectionStatus()

  return (
    <section className="card stack">
      <h2>Proteção de regras por senha</h2>
      <p className="muted">
        Quando ativado, qualquer criação, edição ou remoção de regras exige esta senha.
      </p>
      {loading && <p className="muted">Carregando…</p>}
      <FormErrorMessage errorMessage={errorMessage} />
      {!loading && status && !status.enabled && (
        <EnableRuleProtectionForm
          onEnable={async (password, questions) => {
            await ruleProtection.enable(password, questions)
          }}
        />
      )}
      {!loading && status?.enabled && (
        <ManageRuleProtection
          questions={status.questions}
          onChangePassword={async (currentPassword, newPassword) => {
            await ruleProtection.changePassword(currentPassword, newPassword)
          }}
          onRecoverPassword={async (answers, newPassword) => {
            await ruleProtection.recoverPassword(answers, newPassword)
          }}
          onDisable={async (password) => {
            await ruleProtection.disable(password)
          }}
        />
      )}
    </section>
  )
}
