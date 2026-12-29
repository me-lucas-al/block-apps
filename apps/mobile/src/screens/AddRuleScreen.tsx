import type { NewBlockRule } from '@block-apps/api'
import type { InstalledApp } from '../../modules/app-blocker'
import { FormScreen } from '../components/layout/FormScreen'
import { AppPicker } from '../components/rules/apps/AppPicker'
import { KeywordField } from '../components/rules/form/KeywordField'
import { RuleKindSelector } from '../components/rules/form/RuleKindSelector'
import { RuleModeSelector } from '../components/rules/form/RuleModeSelector'
import { Button } from '../components/ui/button/Button'
import { Notice } from '../components/ui/Notice'
import { useAndroidRuleForm } from '../hooks/rules/useAndroidRuleForm'
import { useAppCatalog } from '../hooks/rules/useAppCatalog'

type AddRuleScreenProps = {
  installedApps: readonly InstalledApp[]
  onSubmit: (rule: NewBlockRule) => Promise<void>
  onCancel: () => void
}

export function AddRuleScreen({ installedApps, onSubmit, onCancel }: AddRuleScreenProps) {
  const { suggestions, labelFor } = useAppCatalog(installedApps)
  const form = useAndroidRuleForm({ createRule: onSubmit, closeForm: onCancel })

  return (
    <FormScreen title="Novo bloqueio" onBack={onCancel}>
      <RuleKindSelector kind={form.kind} onKindChange={form.changeRuleKind} />
      {form.kind === 'app' ? (
        <AppPicker
          installedApps={installedApps}
          suggestions={suggestions}
          labelFor={labelFor}
          selectedPackage={form.packageName}
          onSelect={form.setPackageName}
        />
      ) : (
        <KeywordField keyword={form.keyword} onKeywordChange={form.setKeyword} />
      )}
      <RuleModeSelector
        mode={form.mode}
        windows={form.windows}
        onModeChange={form.setMode}
        onWindowsChange={form.setWindows}
      />
      <Notice tone="danger" message={form.error} />
      <Button
        label={form.submitting ? 'Bloqueando…' : 'Bloquear'}
        busy={form.submitting}
        onPress={() => void form.submitRule()}
      />
      <Button label="Cancelar" variant="secondary" disabled={form.submitting} onPress={onCancel} />
    </FormScreen>
  )
}
