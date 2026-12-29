export function readIdTokenClaims(idToken: string): Readonly<Record<string, unknown>> {
  const payloadBase64 = idToken.split('.')[1]
  if (!payloadBase64) return {}
  try {
    const standardBase64 = payloadBase64.replace(/-/g, '+').replace(/_/g, '/')
    const paddedBase64 = standardBase64.padEnd(Math.ceil(standardBase64.length / 4) * 4, '=')
    const claims: unknown = JSON.parse(atob(paddedBase64))
    return typeof claims === 'object' && claims !== null ? { ...claims } : {}
  } catch {
    return {}
  }
}
