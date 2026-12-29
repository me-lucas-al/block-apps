import type { NewBlockRule } from '@block-apps/api'
import { FormScreen } from '../components/layout/FormScreen'
import { RuleModeSelector } from '../components/rules/form/RuleModeSelector'
import { Button } from '../components/ui/button/Button'
import { TextField } from '../components/ui/fields/TextField'
import { Notice } from '../components/ui/Notice'
import { useIosGroupRuleForm } from '../hooks/rules/useIosGroupRuleForm'
import type { GroupSelectionPort } from '../ports/groupselection/GroupSelectionPort'

type AddGroupRuleScreenProps = {
  groupSelection: GroupSelectionPort
  onSubmit: (rule: NewBlockRule) => Promise<void>
  onCancel: () => void
}

export function AddGroupRuleScreen({ groupSelection, onSubmit, onCancel }: AddGroupRuleScreenProps) {
  const form = useIosGroupRuleForm({
    groupSelection,
    createGroupRule: onSubmit,
    closeForm: onCancel,
  })

  return (
    <FormScreen title="Bloquear grupo de apps" onBack={onCancel}>
      <TextField
        label="Nome do grupo"
        placeholder="Ex.: Redes sociais"
        value={form.groupName}
        onChangeText={form.changeGroupName}
      />
      <Button
        label={form.appsChosen ? 'Apps escolhidos (alterar)' : 'Escolher apps'}
        variant="secondary"
        onPress={() => void form.chooseAppsForGroup()}
      />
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
        onPress={() => void form.submitGroupRule()}
      />
      <Button label="Cancelar" variant="secondary" disabled={form.submitting} onPress={onCancel} />
    </FormScreen>
  )
}
