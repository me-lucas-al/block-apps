export function OpeningLock() {
  return (
    <svg className="opening-lock" viewBox="0 0 100 100" aria-hidden="true">
      <path className="opening-lock__shackle" d="M29 50V28a21 21 0 0 1 42 0v2" />
      <rect className="opening-lock__body" x="10" y="44" width="80" height="56" rx="16" />
      <rect className="opening-lock__keyhole" x="43.5" y="60" width="13" height="24" rx="6.5" />
    </svg>
  )
}
