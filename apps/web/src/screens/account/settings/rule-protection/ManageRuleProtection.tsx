import { useState } from 'react'
import { ChangeRuleProtectionPasswordForm } from './ChangeRuleProtectionPasswordForm'
import { DisableRuleProtectionForm } from './DisableRuleProtectionForm'
import { RecoverRuleProtectionForm } from './RecoverRuleProtectionForm'

type ManageMode = 'idle' | 'change' | 'recover' | 'disable'

type ManageRuleProtectionProps = {
  readonly questions: readonly string[]
  readonly onChangePassword: (currentPassword: string, newPassword: string) => Promise<void>
  readonly onRecoverPassword: (answers: readonly string[], newPassword: string) => Promise<void>
  readonly onDisable: (password: string) => Promise<void>
}

export function ManageRuleProtection({
  questions,
  onChangePassword,
  onRecoverPassword,
  onDisable,
}: ManageRuleProtectionProps) {
  const [mode, setMode] = useState<ManageMode>('idle')
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const openMode = (nextMode: ManageMode) => {
    setMode(nextMode)
    setSuccessMessage(null)
  }

  return (
    <div className="stack">
      <p>
        <strong>Status:</strong> proteção por senha ativa.
      </p>
      {successMessage && <p className="notice">{successMessage}</p>}
      {mode === 'idle' && (
        <div className="row">
          <button type="button" className="button button--quiet" onClick={() => openMode('change')}>
            Trocar senha
          </button>
          <button type="button" className="button button--quiet" onClick={() => openMode('recover')}>
            Esqueci a senha
          </button>
          <button type="button" className="button button--quiet" onClick={() => openMode('disable')}>
            Desativar
          </button>
        </div>
      )}
      {mode === 'change' && (
        <ChangeRuleProtectionPasswordForm
          onCancel={() => openMode('idle')}
          onChangePassword={async (currentPassword, newPassword) => {
            await onChangePassword(currentPassword, newPassword)
            openMode('idle')
            setSuccessMessage('Senha de proteção atualizada.')
          }}
        />
      )}
      {mode === 'recover' && (
        <RecoverRuleProtectionForm
          questions={questions}
          onCancel={() => openMode('idle')}
          onRecover={async (answers, newPassword) => {
            await onRecoverPassword(answers, newPassword)
            openMode('idle')
            setSuccessMessage('Senha de proteção redefinida.')
          }}
        />
      )}
      {mode === 'disable' && (
        <DisableRuleProtectionForm onCancel={() => openMode('idle')} onDisable={onDisable} />
      )}
    </div>
  )
}
