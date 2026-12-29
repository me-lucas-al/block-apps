import { PATHS, type AccountRouteName } from './routes'

export function findAccountRedirect(routeName: AccountRouteName, signedIn: boolean): string | null {
  if (routeName === 'account') return signedIn ? null : PATHS.signIn
  return signedIn ? PATHS.account : null
}
