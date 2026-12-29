import { type AppSuggestion, type KnownApp, searchApps } from '@block-apps/core'
import { spacing } from '@block-apps/design'
import { useMemo, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { useTextStyles } from '../../../theme/useTextStyles'
import { TextField } from '../../ui/fields/TextField'
import { AppOptionRow } from './AppOptionRow'

const MAX_VISIBLE_OPTIONS = 20

type AppPickerProps = {
  installedApps: readonly KnownApp[]
  suggestions: readonly AppSuggestion[]
  labelFor: (packageName: string) => string
  selectedPackage: string | null
  onSelect: (packageName: string) => void
}

export function AppPicker(props: AppPickerProps) {
  const { installedApps, suggestions, labelFor, selectedPackage, onSelect } = props
  const textStyles = useTextStyles()
  const [query, setQuery] = useState('')

  const matchingApps = useMemo(
    () => searchApps({ installed: installedApps, suggestions, query }),
    [installedApps, suggestions, query],
  )
  const visibleOptions = matchingApps.slice(0, MAX_VISIBLE_OPTIONS)
  const hiddenCount = matchingApps.length - visibleOptions.length

  return (
    <View style={styles.container}>
      <TextField
        label="Buscar app"
        hint="Você pode bloquear um app mesmo sem tê-lo instalado."
        placeholder="Nome, pacote ou link da Play Store"
        autoCorrect={false}
        value={query}
        onChangeText={setQuery}
      />
      {selectedPackage && (
        <Text accessibilityLiveRegion="polite" style={textStyles.itemTitle}>
          {`Selecionado: ${labelFor(selectedPackage)}`}
        </Text>
      )}
      {matchingApps.length === 0 && <Text style={textStyles.muted}>Nenhum app encontrado.</Text>}
      {visibleOptions.map((option) => (
        <AppOptionRow
          key={option.packageName}
          option={option}
          selected={option.packageName === selectedPackage}
          onSelect={onSelect}
        />
      ))}
      {hiddenCount > 0 && (
        <Text style={textStyles.muted}>
          {`Mais ${hiddenCount} resultados. Refine a busca para encontrar o app.`}
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
})
