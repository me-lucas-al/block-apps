import { type AppSuggestion, searchApps } from '@block-apps/core'
import { spacing } from '@block-apps/design'
import { useMemo, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import type { InstalledApp } from '../../../../modules/app-blocker'
import { useTextStyles } from '../../../theme/useTextStyles'
import { TextField } from '../../ui/fields/TextField'
import { AppOptionRow } from './AppOptionRow'

const MAX_VISIBLE_OPTIONS = 25

type AppPickerProps = {
  installedApps: readonly InstalledApp[]
  suggestions?: readonly AppSuggestion[]
  labelFor: (packageName: string) => string
  selectedPackage: string | null
  onSelect: (packageName: string) => void
}

export function AppPicker(props: AppPickerProps) {
  const { installedApps, labelFor, selectedPackage, onSelect } = props
  const textStyles = useTextStyles()
  const [query, setQuery] = useState('')

  const iconByPackage = useMemo(
    () => new Map(installedApps.map((app) => [app.packageName, app.iconUri])),
    [installedApps],
  )

  const matchingApps = useMemo(
    () =>
      searchApps({ installed: installedApps, suggestions: [], query }).filter(
        (option) => option.installed,
      ),
    [installedApps, query],
  )
  const visibleOptions = matchingApps.slice(0, MAX_VISIBLE_OPTIONS)
  const hiddenCount = matchingApps.length - visibleOptions.length

  return (
    <View style={styles.container}>
      <TextField
        label="Buscar app instalado"
        placeholder="Nome do app"
        autoCorrect={false}
        value={query}
        onChangeText={setQuery}
      />
      {selectedPackage && (
        <Text accessibilityLiveRegion="polite" style={textStyles.itemTitle}>
          {`Selecionado: ${labelFor(selectedPackage)}`}
        </Text>
      )}
      {matchingApps.length === 0 && (
        <Text style={textStyles.muted}>Nenhum app instalado encontrado.</Text>
      )}
      {visibleOptions.map((option) => (
        <AppOptionRow
          key={option.packageName}
          option={option}
          iconUri={iconByPackage.get(option.packageName)}
          selected={option.packageName === selectedPackage}
          onSelect={onSelect}
        />
      ))}
      {hiddenCount > 0 && (
        <Text style={textStyles.muted}>
          {`Mais ${hiddenCount} apps instalados. Digite para filtrar.`}
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
})
