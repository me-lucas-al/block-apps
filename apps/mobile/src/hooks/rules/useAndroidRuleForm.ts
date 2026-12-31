import { describeApiFailure, isRuleProtectionCancelled, type NewBlockRule } from '@block-apps/api'
import { BLANK_WINDOW, type BlockMode, type TimeWindow } from '@block-apps/core'
import { useState } from 'react'
import type { RuleKind } from '../../components/rules/form/RuleKindSelector'
import { buildAppRule } from '../../rules/buildAppRule'
import { buildKeywordRule } from '../../rules/buildKeywordRule'
import { ruleErrorMessage } from '../../rules/ruleErrorMessage'
import { useSingleSubmission } from '../forms/useSingleSubmission'

type AndroidRuleFormDependencies = {
  createRule: (rule: NewBlockRule) => Promise<void>
  closeForm: () => void
}

export function useAndroidRuleForm({ createRule, closeForm }: AndroidRuleFormDependencies) {
  const [kind, setKind] = useState<RuleKind>('app')
  const [packageName, setPackageName] = useState<string | null>(null)
  const [keyword, setKeyword] = useState('')
  const [mode, setMode] = useState<BlockMode>('always')
  const [windows, setWindows] = useState<TimeWindow[]>([BLANK_WINDOW])
  const { submitting, submitOnce } = useSingleSubmission()
  const [error, setError] = useState<string | null>(null)

  const sendRule = async () => {
    const draft =
      kind === 'app'
        ? buildAppRule({ packageName, mode, windows })
        : buildKeywordRule({ keyword, mode, windows })
    if (!draft.rule) return setError(ruleErrorMessage(draft.error))

    setError(null)
    try {
      await createRule(draft.rule)
      closeForm()
    } catch (failure: unknown) {
      if (!isRuleProtectionCancelled(failure)) setError(describeApiFailure(failure))
    }
  }

  const changeRuleKind = (nextKind: RuleKind) => {
    setError(null)
    setKind(nextKind)
  }

  return {
    kind,
    packageName,
    keyword,
    mode,
    windows,
    submitting,
    error,
    changeRuleKind,
    setPackageName,
    setKeyword,
    setMode,
    setWindows,
    submitRule: () => submitOnce(sendRule),
  }
}
