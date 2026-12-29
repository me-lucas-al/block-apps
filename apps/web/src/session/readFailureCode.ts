import type { ApiError } from '@block-apps/api'

export function readFailureCode({ details }: ApiError): string | null {
  if (typeof details !== 'object' || details === null || !('code' in details)) return null
  return typeof details.code === 'string' ? details.code : null
}
