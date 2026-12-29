const PLACEHOLDER_ROWS = ['first', 'second', 'third', 'fourth']

export function UserListSkeleton() {
  return (
    <div className="users__list" role="status">
      <span className="visually-hidden">Carregando usuários…</span>
      {PLACEHOLDER_ROWS.map((placeholderRow) => (
        <span key={placeholderRow} className="skeleton" />
      ))}
    </div>
  )
}
