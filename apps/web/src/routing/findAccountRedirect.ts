import { isSignedInRoute, PATHS, type AccountRouteName } from './routes'

export function findAccountRedirect(routeName: AccountRouteName, signedIn: boolean): string | null {
  if (isSignedInRoute(routeName)) return signedIn ? null : PATHS.signIn
  return signedIn ? PATHS.account : null
}
