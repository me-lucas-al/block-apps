const PLACEHOLDER_ROWS = ['first', 'second', 'third']

export function RuleListSkeleton() {
  return (
    <div className="rule-list" role="status">
      <span className="visually-hidden">Carregando suas regras…</span>
      {PLACEHOLDER_ROWS.map((placeholderRow) => (
        <span key={placeholderRow} className="skeleton" />
      ))}
    </div>
  )
}
