import { PATHS } from './routes'

export type AccountPage = {
  readonly label: string
  readonly path: string
}

export const ACCOUNT_PAGES: readonly AccountPage[] = [
  { label: 'Início', path: PATHS.account },
  { label: 'Aparelhos', path: PATHS.accountDevices },
  { label: 'Configurações', path: PATHS.accountSettings },
]
