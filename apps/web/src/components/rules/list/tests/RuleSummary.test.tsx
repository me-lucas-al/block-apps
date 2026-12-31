import type { BlockRule } from '@block-apps/core'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { RuleSummary } from '../RuleSummary'

const WEDNESDAY_AT_LUNCH = new Date(2026, 11, 30, 12, 24)

function renderRule(windows: BlockRule['windows']): string {
  const rule: BlockRule = {
    id: 'site~youtube.com',
    targetType: 'site',
    target: 'youtube.com',
    mode: 'schedule',
    windows,
  }
  return renderToStaticMarkup(
    <RuleSummary rule={rule} pendingChange={undefined} now={WEDNESDAY_AT_LUNCH} />,
  )
}

describe('RuleSummary', () => {
  it('describes the schedule and draws the open hours of today', () => {
    const markup = renderRule([{ days: [1, 2, 3, 4, 5], start: '12:00', end: '13:00' }])

    expect(markup).toContain('Liberado só seg a sex, 12:00 às 13:00')
    expect(markup).toContain('class="day-strip__open" x="720" width="60"')
  })

  it('tells screen readers whether the rule is open now', () => {
    const markup = renderRule([{ days: [3], start: '12:00', end: '13:00' }])

    expect(markup).toContain('Agora: livre até 13h.')
  })

  it('draws the early hours of a window that started yesterday', () => {
    const markup = renderRule([{ days: [2], start: '22:00', end: '02:00' }])

    expect(markup).toContain('do dia seguinte')
    expect(markup).toContain('class="day-strip__open" x="0" width="120"')
  })
})
