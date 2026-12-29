import { describe, expect, it } from 'vitest'
import { renderTokensCss } from '../renderTokensCss'

describe('renderTokensCss', () => {
  it('matches the committed css/tokens.css', async () => {
    await expect(renderTokensCss()).toMatchFileSnapshot('../../../css/tokens.css')
  })

  it('writes sizes in rem and names in kebab case', () => {
    const tokensCss = renderTokensCss()

    expect(tokensCss).toContain('--space-lg: 1rem;')
    expect(tokensCss).toContain('--color-on-primary-soft: ')
  })
})
