import type { RuleKind } from '../../../rules/drafts/ruleKinds'
import { TextField } from '../../forms/fields/TextField'
import { AppTargetField } from './AppTargetField'

type RuleTargetFieldProps = {
  readonly kind: RuleKind
  readonly target: string
  readonly onTargetChange: (target: string) => void
}

export function RuleTargetField({ kind, target, onTargetChange }: RuleTargetFieldProps) {
  if (kind === 'app') {
    return <AppTargetField packageName={target} onPackageChoose={onTargetChange} />
  }
  if (kind === 'site') {
    return (
      <TextField
        key="site"
        label="Endereço do site"
        hint="Por exemplo, youtube.com. Vale para o domínio inteiro."
        type="text"
        inputMode="url"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        value={target}
        onTextChange={onTargetChange}
      />
    )
  }
  return (
    <TextField
      key="keyword"
      label="Palavra ou frase"
      hint="Por exemplo, aposta online. Bloqueia pesquisas que tenham essas palavras juntas."
      type="text"
      autoComplete="off"
      autoCapitalize="none"
      value={target}
      onTextChange={onTargetChange}
    />
  )
}
