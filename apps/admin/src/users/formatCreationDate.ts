export function formatCreationDate(createdAt: string): string {
  const creationDate = new Date(createdAt)
  if (Number.isNaN(creationDate.getTime())) return '—'
  return creationDate.toLocaleDateString('pt-BR')
}
