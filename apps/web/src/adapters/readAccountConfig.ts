export type AccountConfig = {
  readonly apiUrl: string
  readonly cognitoUserPoolId: string
  readonly cognitoClientId: string
  readonly cognitoHostedDomain: string | null
}

export function readAccountConfig(): AccountConfig | null {
  const apiUrl = import.meta.env.VITE_API_URL
  const cognitoUserPoolId = import.meta.env.VITE_COGNITO_USER_POOL_ID
  const cognitoClientId = import.meta.env.VITE_COGNITO_CLIENT_ID
  if (!apiUrl || !cognitoUserPoolId || !cognitoClientId) return null

  return {
    apiUrl,
    cognitoUserPoolId,
    cognitoClientId,
    cognitoHostedDomain: import.meta.env.VITE_COGNITO_HOSTED_DOMAIN || null,
  }
}
