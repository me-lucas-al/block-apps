interface ImportMetaEnv {
  readonly VITE_API_URL?: string
  readonly VITE_COGNITO_USER_POOL_ID?: string
  readonly VITE_COGNITO_CLIENT_ID?: string
  readonly VITE_COGNITO_HOSTED_DOMAIN?: string
  readonly VITE_SUPPORT_EMAIL?: string
  readonly VITE_CHROME_STORE_URL?: string
  readonly VITE_EDGE_STORE_URL?: string
  readonly VITE_FIREFOX_STORE_URL?: string
  readonly VITE_PLAY_STORE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
