import type { NewBlockGroupInput } from '@block-apps/core'
import { spacing } from '@block-apps/design'
import { StyleSheet, View } from 'react-native'
import type { InstalledApp } from '../../modules/app-blocker'
import { SiteItemsField } from '../components/groups/SiteItemsField'
import { FormScreen } from '../components/layout/FormScreen'
import { AppOptionRow } from '../components/rules/apps/AppOptionRow'
import { Button } from '../components/ui/button/Button'
import { TextField } from '../components/ui/fields/TextField'
import { Notice } from '../components/ui/Notice'
import { useAddGroupForm } from '../hooks/groups/useAddGroupForm'

const MAX_SHOWN_APPS = 15

type AddGroupScreenProps = {
  installedApps: readonly InstalledApp[]
  onSubmit: (input: NewBlockGroupInput) => Promise<void>
  onCancel: () => void
}

export function AddGroupScreen({ installedApps, onSubmit, onCancel }: AddGroupScreenProps) {
  const form = useAddGroupForm({ onSubmit, onCancel })
  const filteredApps = installedApps
    .filter((app) => app.label.toLowerCase().includes(form.query.trim().toLowerCase()))
    .slice(0, MAX_SHOWN_APPS)

  return (
    <FormScreen title="Novo grupo" onBack={onCancel}>
      <TextField label="Nome do grupo" placeholder="Ex.: Redes sociais" value={form.name} onChangeText={form.setName} />
      <SiteItemsField
        siteInput={form.siteInput}
        sites={form.sites}
        onSiteInputChange={form.setSiteInput}
        onAddSite={form.addSite}
        onRemoveSite={form.removeSite}
      />
      <View style={styles.section}>
        <TextField label="Apps instalados" placeholder="Filtrar apps" value={form.query} onChangeText={form.setQuery} />
        {filteredApps.map((app) => (
          <AppOptionRow
            key={app.packageName}
            option={{ packageName: app.packageName, label: app.label, installed: true, suggested: false }}
            iconUri={app.iconUri}
            selected={form.selectedPackages.includes(app.packageName)}
            onSelect={form.togglePackage}
          />
        ))}
      </View>
      <Notice tone="danger" message={form.error} />
      <Button label={form.submitting ? 'Criando…' : 'Criar grupo'} busy={form.submitting} onPress={() => void form.save()} />
      <Button label="Cancelar" variant="ghost" disabled={form.submitting} onPress={onCancel} />
    </FormScreen>
  )
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm },
})
