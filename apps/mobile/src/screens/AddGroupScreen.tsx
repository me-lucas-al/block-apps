import type { BlockGroup, NewBlockGroupInput } from '@block-apps/core'
import { spacing } from '@block-apps/design'
import { Alert, StyleSheet, Text, View } from 'react-native'
import type { InstalledApp } from '../../modules/app-blocker'
import { SiteItemsField } from '../components/groups/SiteItemsField'
import { FormScreen } from '../components/layout/FormScreen'
import { AppOptionRow } from '../components/rules/apps/AppOptionRow'
import { Button } from '../components/ui/button/Button'
import { TextField } from '../components/ui/fields/TextField'
import { Notice } from '../components/ui/Notice'
import { useAddGroupForm } from '../hooks/groups/useAddGroupForm'
import { useTextStyles } from '../theme/useTextStyles'

const MAX_SHOWN_APPS = 15

type AddGroupScreenProps = {
  installedApps: readonly InstalledApp[]
  initialGroup?: BlockGroup
  onSubmit: (input: NewBlockGroupInput) => Promise<void>
  onDelete?: (groupId: string) => Promise<void>
  onCancel: () => void
}

export function AddGroupScreen(props: AddGroupScreenProps) {
  const { installedApps, initialGroup, onSubmit, onDelete, onCancel } = props
  const form = useAddGroupForm({ initialGroup, onSubmit, onCancel })
  const textStyles = useTextStyles()
  const isEditing = initialGroup !== undefined
  const filteredApps = installedApps
    .filter((app) => app.label.toLowerCase().includes(form.query.trim().toLowerCase()))
    .slice(0, MAX_SHOWN_APPS)

  const confirmDelete = () => {
    if (!initialGroup || !onDelete) return
    Alert.alert('Excluir grupo?', `Remover "${initialGroup.name}" dos seus grupos de bloqueio?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => void onDelete(initialGroup.id).then(onCancel),
      },
    ])
  }

  return (
    <FormScreen title={isEditing ? 'Editar grupo' : 'Novo grupo'} onBack={onCancel}>
      <TextField
        label="Nome do grupo"
        placeholder="Ex.: Redes sociais"
        value={form.name}
        onChangeText={form.setName}
      />
      <SiteItemsField
        siteInput={form.siteInput}
        sites={form.sites}
        onSiteInputChange={form.setSiteInput}
        onAddSite={form.addSite}
        onRemoveSite={form.removeSite}
      />
      <View style={styles.section}>
        <Text style={textStyles.sectionTitle}>Apps instalados</Text>
        <TextField label="Filtrar apps" placeholder="Filtrar apps" value={form.query} onChangeText={form.setQuery} />
        {filteredApps.map((app) => (
          <AppOptionRow
            key={app.packageName}
            option={{ packageName: app.packageName, label: app.label, installed: true, suggested: false }}
            iconUri={app.iconUri}
            multiple
            selected={form.selectedPackages.includes(app.packageName)}
            onSelect={form.togglePackage}
          />
        ))}
      </View>
      <Notice tone="danger" message={form.error} />
      <View style={styles.actions}>
        <Button
          label={
            form.submitting
              ? isEditing
                ? 'Salvando…'
                : 'Criando…'
              : isEditing
                ? 'Salvar grupo'
                : 'Criar grupo'
          }
          busy={form.submitting}
          onPress={() => void form.save()}
        />
        {isEditing && onDelete && (
          <Button label="Excluir grupo" variant="danger" disabled={form.submitting} onPress={confirmDelete} />
        )}
      </View>
    </FormScreen>
  )
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm },
  actions: { marginTop: 'auto', gap: spacing.sm, paddingTop: spacing.md },
})
