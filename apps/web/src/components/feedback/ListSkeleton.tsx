const PLACEHOLDER_ROWS = ['first', 'second', 'third']

type ListSkeletonProps = {
  readonly loadingText: string
}

export function ListSkeleton({ loadingText }: ListSkeletonProps) {
  return (
    <div className="stack" role="status">
      <span className="visually-hidden">{loadingText}</span>
      {PLACEHOLDER_ROWS.map((placeholderRow) => (
        <span key={placeholderRow} className="skeleton" />
      ))}
    </div>
  )
}
