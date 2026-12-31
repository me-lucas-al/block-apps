import { type FormEvent, useState } from 'react'
import { useRuleProtectionPrompt } from '../../../hooks/useRuleProtection'
import { ErrorNotice } from '../../layout/ErrorNotice'
import { TextField } from '../../layout/TextField'
import { RecoverRuleProtectionForm } from './RecoverRuleProtectionForm'

export function RuleProtectionPromptModal() {
  const prompt = useRuleProtectionPrompt()
  const [password, setPassword] = useState('')
  const [recovering, setRecovering] = useState(false)

  if (!prompt) return null

  const close = () => {
    setPassword('')
    setRecovering(false)
    prompt.cancel()
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!password) return
    const entered = password
    setPassword('')
    prompt.submitPassword(entered)
  }

  return (
    <section className="card stack" role="dialog" aria-label="Senha de proteção das regras">
      <strong>{recovering ? 'Recuperar senha de proteção' : 'Digite a senha de proteção'}</strong>
      {recovering ? (
        <RecoverRuleProtectionForm
          questions={prompt.questions}
          onCancel={() => setRecovering(false)}
          onRecover={async (answers, newPassword) => {
            await prompt.recoverPassword(answers, newPassword)
            setRecovering(false)
          }}
        />
      ) : (
        <form className="stack" onSubmit={handleSubmit}>
          <TextField
            id="rp-prompt-pw"
            label="Senha de proteção"
            type="password"
            value={password}
            onTextChange={setPassword}
            required
          />
          <ErrorNotice message={prompt.errorMessage} />
          <div className="row">
            <button type="button" className="button button--quiet" onClick={() => setRecovering(true)}>
              Esqueci a senha
            </button>
            <button type="button" className="button button--quiet" onClick={close}>
              Cancelar
            </button>
            <button type="submit" className="button">
              Confirmar
            </button>
          </div>
        </form>
      )}
    </section>
  )
}
