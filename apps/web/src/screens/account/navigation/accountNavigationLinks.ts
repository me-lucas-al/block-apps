import type { SignedInRouteName } from '../../../routing/routes'

export type AccountNavigationLink = {
  readonly routeName: SignedInRouteName
  readonly label: string
}

export const ACCOUNT_NAVIGATION_LINKS: readonly AccountNavigationLink[] = [
  { routeName: 'account', label: 'Início' },
  { routeName: 'rules', label: 'Regras' },
  { routeName: 'accountDevices', label: 'Aparelhos' },
  { routeName: 'accountSettings', label: 'Configurações' },
]
