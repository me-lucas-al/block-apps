export function formatClock(moment: Date): string {
  const minutes = moment.getMinutes()
  const minutesText = minutes === 0 ? '' : String(minutes).padStart(2, '0')
  return `${moment.getHours()}h${minutesText}`
}

export function isSameDay(first: Date, second: Date): boolean {
  return first.toDateString() === second.toDateString()
}

export function describeChangeMoment(changeAt: Date, now: Date): string {
  const timeText = `às ${formatClock(changeAt)}`
  if (isSameDay(changeAt, now)) return timeText

  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
  if (isSameDay(changeAt, tomorrow)) return `amanhã ${timeText}`

  const weekday = changeAt.toLocaleDateString('pt-BR', { weekday: 'long' })
  if (changeAt.getDay() !== now.getDay()) return `${weekday} ${timeText}`

  const dateText = changeAt.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
  return `${weekday}, ${dateText}, ${timeText}`
}
