import type { TargetType } from '@block-apps/core'

export type RuleKind = Extract<TargetType, 'app' | 'site' | 'keyword'>

export const RULE_KINDS: readonly RuleKind[] = ['app', 'site', 'keyword']

type RuleKindText = {
  readonly label: string
  readonly groupTitle: string
  readonly appliesTo: string
}

export const RULE_KIND_TEXTS: Readonly<Record<RuleKind, RuleKindText>> = {
  app: { label: 'App', groupTitle: 'Apps', appliesTo: 'Vale no Android, com o app Block Apps.' },
  site: {
    label: 'Site',
    groupTitle: 'Sites',
    appliesTo: 'Vale no navegador do computador, com a extensão.',
  },
  keyword: {
    label: 'Palavra de busca',
    groupTitle: 'Palavras de busca',
    appliesTo: 'Vale na extensão e, no Android, no Chrome e no Samsung Internet.',
  },
}
