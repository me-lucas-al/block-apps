import { type AppOption, POPULAR_ANDROID_APPS, searchApps } from '@block-apps/core'
import { useMemo, useState } from 'react'
import { labelAndroidApp } from '../../../rules/texts/describeRuleTarget'
import { ChoiceGroup } from '../../forms/fields/ChoiceGroup'
import { TextField } from '../../forms/fields/TextField'

const MAX_VISIBLE_APPS = 4

type AppTargetFieldProps = {
  readonly packageName: string
  readonly onPackageChoose: (packageName: string) => void
}

function describeAppOption({ packageName, suggested }: AppOption): string {
  return suggested ? packageName : 'Pacote digitado por você. Confira se está certo.'
}

export function AppTargetField({ packageName, onPackageChoose }: AppTargetFieldProps) {
  const [searchText, setSearchText] = useState('')
  const foundApps = useMemo(
    () => searchApps({ installed: [], suggestions: POPULAR_ANDROID_APPS, query: searchText }),
    [searchText],
  )
  const visibleApps = foundApps.slice(0, MAX_VISIBLE_APPS)
  const hiddenAppCount = foundApps.length - visibleApps.length

  return (
    <div className="app-target stack">
      <TextField
        label="Procurar app"
        hint="Nome do app, nome do pacote (com.exemplo.app) ou link da Play Store."
        type="search"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        value={searchText}
        onTextChange={setSearchText}
      />
      {visibleApps.length > 0 && (
        <ChoiceGroup
          legend="Qual app bloquear"
          options={visibleApps.map((app) => ({
            choice: app.packageName,
            label: app.label,
            description: describeAppOption(app),
          }))}
          selectedChoice={packageName}
          onChoose={onPackageChoose}
        />
      )}
      <p role="status" className="field__hint">
        {foundApps.length === 0 && 'Nenhum app com esse nome. Tente o nome do pacote ou o link da Play Store.'}
        {hiddenAppCount > 0 && `Mais ${hiddenAppCount} na lista. Digite o nome para encontrar.`}
      </p>
      {packageName && (
        <p>
          Escolhido: <strong>{labelAndroidApp(packageName)}</strong>
        </p>
      )}
    </div>
  )
}
