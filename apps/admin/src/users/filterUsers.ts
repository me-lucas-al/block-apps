import type { AdminUser } from '../ports/userTypes'

const COMBINING_MARKS = /\p{M}/gu

function simplifyText(text: string): string {
  return text.normalize('NFD').replace(COMBINING_MARKS, '').toLowerCase().trim()
}

export function filterUsers(users: readonly AdminUser[], searchText: string): readonly AdminUser[] {
  const simplifiedSearch = simplifyText(searchText)
  if (simplifiedSearch === '') return users
  return users.filter((user) =>
    simplifyText(`${user.displayName ?? ''} ${user.email}`).includes(simplifiedSearch),
  )
}
