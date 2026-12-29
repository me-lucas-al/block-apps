const REQUIRED_BUILD_VARIABLES = [
  'EXPO_PUBLIC_API_URL',
  'EXPO_PUBLIC_COGNITO_USER_POOL_ID',
  'EXPO_PUBLIC_COGNITO_CLIENT_ID',
  'EXPO_PUBLIC_COGNITO_HOSTED_DOMAIN',
]

const missingVariables = REQUIRED_BUILD_VARIABLES.filter((name) => !process.env[name]?.trim())

if (missingVariables.length > 0) {
  for (const name of missingVariables) console.error(`Missing EAS environment variable: ${name}`)
  process.exit(1)
}
if (!process.env.EXPO_PUBLIC_API_URL.startsWith('https://')) {
  console.error('EXPO_PUBLIC_API_URL must start with https://')
  process.exit(1)
}
if (process.env.EXPO_PUBLIC_COGNITO_HOSTED_DOMAIN.includes('://')) {
  console.error('EXPO_PUBLIC_COGNITO_HOSTED_DOMAIN must not include a scheme')
  process.exit(1)
}
console.log('Every required EAS environment variable is valid.')
