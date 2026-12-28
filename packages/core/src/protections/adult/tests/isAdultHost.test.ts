import { describe, expect, it } from 'vitest'
import { isAdultHost } from '../isAdultHost'

describe('isAdultHost', () => {
  it.each(['xvideos.com', 'www.chaturbate.com', 'ONLYFANS.com', 'example.xxx', 'meuporno.net', 'cam4.com.'])(
    'blocks %s',
    (host) => expect(isAdultHost(host)).toBe(true),
  )

  it.each(['google.com', 'sussex.ac.uk', 'essex.gov.uk', 'notcam4.com', 'privacy.com', 'sexologia.org'])(
    'allows %s',
    (host) => expect(isAdultHost(host)).toBe(false),
  )
})
