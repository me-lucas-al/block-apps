import { RULE_KIND_LABELS, type RuleKind } from './ruleKinds'

export type PopupSection = RuleKind | 'protection'

export const POPUP_SECTIONS: ReadonlyArray<{ readonly section: PopupSection; readonly label: string }> = [
  { section: 'site', label: RULE_KIND_LABELS.site.tab },
  { section: 'keyword', label: RULE_KIND_LABELS.keyword.tab },
  { section: 'protection', label: 'Proteções' },
]
