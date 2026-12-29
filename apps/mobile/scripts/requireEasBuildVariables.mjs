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
console.log('Every required EAS environment variable is set.')
