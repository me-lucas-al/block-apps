import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { AllowedWindows } from '../AllowedWindows'

describe('AllowedWindows', () => {
  it('describes each window and draws its open hours', () => {
    const markup = renderToStaticMarkup(
      <AllowedWindows windows={[{ days: [1, 2, 3, 4, 5], start: '12:00', end: '13:00' }]} />,
    )

    expect(markup).toContain('Liberado seg a sex, 12:00 às 13:00')
    expect(markup).toContain('class="day-strip__open" x="720" width="60"')
  })

  it('draws both sides of a window that crosses midnight', () => {
    const markup = renderToStaticMarkup(
      <AllowedWindows windows={[{ days: [6], start: '22:00', end: '02:00' }]} />,
    )

    expect(markup).toContain('do dia seguinte')
    expect(markup.match(/day-strip__open/g)).toHaveLength(2)
  })
})
