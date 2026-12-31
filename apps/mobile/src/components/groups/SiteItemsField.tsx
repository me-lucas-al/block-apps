import { spacing } from '@block-apps/design'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { createThemedStyles } from '../../theme/createThemedStyles'
import { fontFamily } from '../../theme/fonts'
import { useTextStyles } from '../../theme/useTextStyles'
import { useThemeColors } from '../../theme/useThemeColors'
import { Button } from '../ui/button/Button'
import { TextField } from '../ui/fields/TextField'
import { SystemIcon } from '../ui/SystemIcon'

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
  const colors = useThemeColors()
  const styles = useSiteStyles()

  return (
    <View style={layoutStyles.section}>
      <Text style={textStyles.sectionTitle}>Sites</Text>
      <TextField
        label="Adicionar site"
        placeholder="Ex.: instagram.com"
        value={siteInput}
        onChangeText={onSiteInputChange}
        onSubmitEditing={onAddSite}
      />
      <Button label="+ Site" variant="secondary" onPress={onAddSite} />
      {sites.map((site, index) => (
        <View
          key={site}
          style={[styles.siteRow, index < sites.length - 1 && styles.divider]}
        >
          <SystemIcon name="web" size={20} color={colors.primary} />
          <Text numberOfLines={1} style={[textStyles.itemTitle, layoutStyles.siteText]}>
            {site}
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Remover site ${site}`}
            onPress={() => onRemoveSite(site)}
            style={styles.removeButton}
          >
            <Text style={styles.removeText}>Remover</Text>
          </Pressable>
        </View>
      ))}
    </View>
  )
}

const layoutStyles = StyleSheet.create({
  section: { gap: spacing.sm },
  siteText: { flex: 1 },
})

const useSiteStyles = createThemedStyles((colors) => ({
  siteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 52,
    paddingVertical: 10,
  },
  divider: { borderBottomWidth: 1, borderBottomColor: colors.line },
  removeButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  removeText: {
    fontFamily: fontFamily.bodySemi,
    fontSize: 13,
    fontWeight: '600',
    color: colors.danger,
  },
}))
