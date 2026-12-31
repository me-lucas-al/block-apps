import { type FormEvent, useState } from 'react'
import { useRuleProtectionPrompt } from '../../../hooks/useRuleProtection'
import { RecoverRuleProtectionForm } from '../../../screens/account/settings/rule-protection/RecoverRuleProtectionForm'
import { ModalDialog } from '../../feedback/ModalDialog'
import { FormErrorMessage } from '../../forms/FormErrorMessage'
import { TextField } from '../../forms/fields/TextField'

export function RuleProtectionPromptDialog() {
  const prompt = useRuleProtectionPrompt()
  const [password, setPassword] = useState('')
  const [recovering, setRecovering] = useState(false)
  const [recoveredNotice, setRecoveredNotice] = useState<string | null>(null)

  if (!prompt) return null

  const resetAndCancel = () => {
    setPassword('')
    setRecovering(false)
    setRecoveredNotice(null)
    prompt.cancel()
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!password) return
    const entered = password
    setPassword('')
    setRecoveredNotice(null)
    prompt.submitPassword(entered)
  }

  return (
    <ModalDialog
      title={recovering ? 'Recuperar senha de proteção' : 'Digite a senha de proteção'}
      onDismiss={resetAndCancel}
    >
      {recovering ? (
        <RecoverRuleProtectionForm
          questions={prompt.questions}
          onCancel={() => setRecovering(false)}
          onRecover={async (answers, newPassword) => {
            await prompt.recoverPassword(answers, newPassword)
            setRecovering(false)
            setRecoveredNotice('Nova senha salva. Digite-a abaixo para confirmar a mudança.')
          }}
        />
      ) : (
        <form className="stack" onSubmit={handleSubmit}>
          <p className="muted">Esta conta exige senha para alterar regras.</p>
          {recoveredNotice && <p className="notice">{recoveredNotice}</p>}
          <TextField
            label="Senha de proteção"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onTextChange={setPassword}
          />
          <FormErrorMessage errorMessage={prompt.errorMessage} />
          <div className="dialog__actions">
            <button type="button" className="button button--quiet" onClick={() => setRecovering(true)}>
              Esqueci a senha
            </button>
            <button type="button" className="button button--quiet" onClick={resetAndCancel}>
              Cancelar
            </button>
            <button type="submit" className="button">
              Confirmar
            </button>
          </div>
        </form>
      )}
    </ModalDialog>
  )
}
