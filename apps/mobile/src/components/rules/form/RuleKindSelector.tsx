import { SegmentedControl } from '../../ui/SegmentedControl'

export type RuleKind = 'app' | 'keyword'

const KIND_OPTIONS = [
  { choice: 'app', label: 'App' },
  { choice: 'keyword', label: 'Palavra de busca' },
] as const

type RuleKindSelectorProps = {
  kind: RuleKind
  onKindChange: (kind: RuleKind) => void
}

export function RuleKindSelector({ kind, onKindChange }: RuleKindSelectorProps) {
  return (
    <SegmentedControl
      accessibilityLabel="O que bloquear"
      options={KIND_OPTIONS}
      selectedChoice={kind}
      onSelect={onKindChange}
    />
  )
}
