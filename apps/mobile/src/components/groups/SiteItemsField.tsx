import { spacing } from '@block-apps/design'
import { StyleSheet, Text, View } from 'react-native'
import { useTextStyles } from '../../theme/useTextStyles'
import { Button } from '../ui/button/Button'
import { TextField } from '../ui/fields/TextField'

type SiteItemsFieldProps = {
  siteInput: string
  sites: readonly string[]
  onSiteInputChange: (value: string) => void
  onAddSite: () => void
  onRemoveSite: (site: string) => void
}

export function SiteItemsField(props: SiteItemsFieldProps) {
  const { siteInput, sites, onSiteInputChange, onAddSite, onRemoveSite } = props
  const textStyles = useTextStyles()

  return (
    <View style={styles.section}>
      <TextField
        label="Adicionar site"
        placeholder="Ex.: instagram.com"
        value={siteInput}
        onChangeText={onSiteInputChange}
        onSubmitEditing={onAddSite}
      />
      <Button label="Adicionar site" variant="secondary" onPress={onAddSite} />
      {sites.map((site) => (
        <View key={site} style={styles.siteRow}>
          <Text style={textStyles.itemTitle}>{site}</Text>
          <Button label="Remover" variant="danger" onPress={() => onRemoveSite(site)} />
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm },
  siteRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
})
