import { afterEach, describe, expect, it, vi } from 'vitest'
import { customMessageHandler } from '../../../src/lambda/customMessage/customMessageHandler'

afterEach(() => vi.unstubAllEnvs())

describe('customMessageHandler', () => {
  it('loads the logo from the public site', async () => {
    vi.stubEnv('SITE_URL', 'https://site.example')

    const { response } = await customMessageHandler({
      triggerSource: 'CustomMessage_SignUp',
      request: { codeParameter: '{####}' },
      response: {},
    })

    expect(response.emailMessage).toContain('src="https://site.example/email-mark.png"')
  })
})
