import type { NewBlockRule } from '@block-apps/api'
import { BLANK_WINDOW, type BlockMode, type TimeWindow } from '@block-apps/core'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { ErrorNotice } from '../../layout/ErrorNotice'
import { TextField } from '../../layout/TextField'
import { RULE_KIND_LABELS, type RuleKind } from '../ruleKinds'
import { WindowEditor } from '../schedule/WindowEditor'
import { BlockModePicker } from './BlockModePicker'
import { buildBlockRule } from './buildBlockRule'
import { ruleErrorMessage } from './ruleErrorMessage'

type RuleFormProps = {
  kind: RuleKind
  onSubmit: (rule: NewBlockRule) => Promise<boolean>
}

export function RuleForm({ kind, onSubmit }: RuleFormProps) {
  const [target, setTarget] = useState('')
  const [mode, setMode] = useState<BlockMode>('always')
  const [windows, setWindows] = useState<TimeWindow[]>([BLANK_WINDOW])
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const labels = RULE_KIND_LABELS[kind]

  const clearRuleForm = () => {
    setTarget('')
    setMode('always')
    setWindows([BLANK_WINDOW])
  }

  const submitRuleForm = async (event: FormEvent) => {
    event.preventDefault()
    if (submitting) return
    const blockRuleOutcome = buildBlockRule({ kind, target, mode, windows })
    if (!blockRuleOutcome.rule) return setError(ruleErrorMessage(blockRuleOutcome.error))

    setError(null)
    setSubmitting(true)
    const created = await onSubmit(blockRuleOutcome.rule)
    setSubmitting(false)
    if (created) clearRuleForm()
  }

  return (
    <form className="stack stack--snug" onSubmit={submitRuleForm}>
      <TextField label={labels.field} placeholder={labels.placeholder} autoComplete="off" spellCheck={false}
        value={target} onTextChange={setTarget} aria-invalid={error !== null} />
      <BlockModePicker selectedMode={mode} onModeChange={setMode} />
      {mode === 'schedule' && <WindowEditor windows={windows} onChange={setWindows} />}
      <ErrorNotice message={error} />
      <button type="submit" className="button" disabled={submitting} aria-busy={submitting}>
        {submitting ? 'Bloqueando…' : labels.submit}
      </button>
    </form>
  )
}
