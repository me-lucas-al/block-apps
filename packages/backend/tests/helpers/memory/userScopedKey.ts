export function userScopedKey(userId: string, id: string): string {
  return `${userId}|${id}`
}
