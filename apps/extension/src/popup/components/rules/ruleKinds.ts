import type { TargetType } from '@block-apps/core'

export type RuleKind = Extract<TargetType, 'site' | 'keyword'>

export const RULE_KINDS: readonly RuleKind[] = ['site', 'keyword']

type RuleKindLabels = {
  readonly tab: string
  readonly field: string
  readonly placeholder: string
  readonly submit: string
  readonly empty: string
}

export const RULE_KIND_LABELS: Record<RuleKind, RuleKindLabels> = {
  site: {
    tab: 'Sites',
    field: 'Site para bloquear',
    placeholder: 'youtube.com',
    submit: 'Bloquear site',
    empty: 'Nenhum site bloqueado ainda',
  },
  keyword: {
    tab: 'Palavras',
    field: 'Palavra ou frase para bloquear nas buscas',
    placeholder: 'apostas',
    submit: 'Bloquear palavra',
    empty: 'Nenhuma palavra bloqueada ainda',
  },
}
