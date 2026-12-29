import type { ReactNode } from 'react'

type RuleGroupSectionProps = {
  readonly title: string
  readonly ruleCount?: number
  readonly appliesTo: string
  readonly children: ReactNode
}

export function RuleGroupSection({ title, ruleCount, appliesTo, children }: RuleGroupSectionProps) {
  return (
    <section className="rule-group">
      <header>
        <h2>
          {title} {ruleCount !== undefined && <span className="badge">{ruleCount}</span>}
        </h2>
        <p className="field__hint">{appliesTo}</p>
      </header>
      <ul className="rule-list">{children}</ul>
    </section>
  )
}
