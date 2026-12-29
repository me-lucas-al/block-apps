export function formatTimeOfDay(moment: Date): string {
  const hours = String(moment.getHours()).padStart(2, '0')
  const minutes = String(moment.getMinutes()).padStart(2, '0')
  return `${hours}:${minutes}`
}
