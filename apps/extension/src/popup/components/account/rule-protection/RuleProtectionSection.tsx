import { describeApiFailure } from '@block-apps/api'
import { type FormEvent, useState } from 'react'
import { useRuleProtectionStatus } from '../../../hooks/useRuleProtection'
import { ErrorNotice } from '../../layout/ErrorNotice'
import { TextField } from '../../layout/TextField'
import { EnableRuleProtectionForm } from './EnableRuleProtectionForm'
import { RecoverRuleProtectionForm } from './RecoverRuleProtectionForm'

type SectionMode = 'idle' | 'enable' | 'disable' | 'recover'

export function RuleProtectionSection() {
  const { status, loading, error, ruleProtection } = useRuleProtectionStatus()
  const [mode, setMode] = useState<SectionMode>('idle')
  const [password, setPassword] = useState('')
  const [actionError, setActionError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleDisable = async (event: FormEvent) => {
    event.preventDefault()
    if (submitting) return
    setActionError(null)
    setSubmitting(true)
    try {
      await ruleProtection.disable(password)
      setPassword('')
      setMode('idle')
    } catch (failure) {
      setActionError(describeApiFailure(failure))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="stack">
      <p>
        <strong>Proteção por senha:</strong>{' '}
        {loading ? 'verificando…' : status?.enabled ? 'ativa' : 'desativada'}
      </p>
      <ErrorNotice message={error ?? actionError} />
      {!loading && status && !status.enabled && mode === 'idle' && (
        <button type="button" className="button button--quiet" onClick={() => setMode('enable')}>
          Ativar proteção por senha
        </button>
      )}
      {mode === 'enable' && (
        <EnableRuleProtectionForm
          onCancel={() => setMode('idle')}
          onEnable={async (nextPassword, questions) => {
            await ruleProtection.enable(nextPassword, questions)
            setMode('idle')
          }}
        />
      )}
      {!loading && status?.enabled && mode === 'idle' && (
        <div className="row">
          <button type="button" className="button button--quiet" onClick={() => setMode('recover')}>
            Esqueci a senha
          </button>
          <button type="button" className="button button--quiet" onClick={() => setMode('disable')}>
            Desativar
          </button>
        </div>
      )}
      {mode === 'recover' && status && (
        <RecoverRuleProtectionForm
          questions={status.questions}
          onCancel={() => setMode('idle')}
          onRecover={async (answers, newPassword) => {
            await ruleProtection.recoverPassword(answers, newPassword)
            setMode('idle')
          }}
        />
      )}
      {mode === 'disable' && (
        <form className="stack" onSubmit={(event) => void handleDisable(event)}>
          <TextField id="rp-disable" label="Senha atual" type="password" value={password} onTextChange={setPassword} required />
          <div className="row">
            <button type="button" className="button button--quiet" onClick={() => setMode('idle')}>Cancelar</button>
            <button type="submit" className="button" disabled={submitting}>{submitting ? 'Desativando…' : 'Desativar'}</button>
          </div>
        </form>
      )}
    </div>
  )
}
