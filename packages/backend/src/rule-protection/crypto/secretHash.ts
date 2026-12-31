import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'

const SALT_BYTES = 16
const KEY_LENGTH = 64

export type HashedSecret = {
  readonly salt: string
  readonly hash: string
}

export function normalizeRecoveryAnswer(answer: string): string {
  return answer.trim().toLowerCase().replace(/\s+/g, ' ')
}

export function hashSecret(secret: string): HashedSecret {
  const salt = randomBytes(SALT_BYTES).toString('hex')
  const hash = scryptSync(secret, salt, KEY_LENGTH).toString('hex')
  return { salt, hash }
}

export function verifySecret(secret: string, salt: string, expectedHash: string): boolean {
  const actual = scryptSync(secret, salt, KEY_LENGTH)
  const expected = Buffer.from(expectedHash, 'hex')
  if (actual.length !== expected.length) return false
  return timingSafeEqual(actual, expected)
}
