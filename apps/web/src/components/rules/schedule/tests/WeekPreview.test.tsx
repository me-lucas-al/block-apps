import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { WeekPreview } from '../WeekPreview'

describe('WeekPreview', () => {
  it('describes only the complete windows', () => {
    const windows = [
      { days: [1 as const], start: '12:00', end: '13:00' },
      { days: [2 as const], start: '12:00', end: '12:00' },
    ]

    const markup = renderToStaticMarkup(<WeekPreview windows={windows} />)

    expect(markup).toContain('Liberado só seg, 12:00 às 13:00</p>')
  })
})
