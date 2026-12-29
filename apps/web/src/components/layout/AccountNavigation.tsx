import { useCurrentRoute } from '../../hooks/useCurrentRoute'
import { ACCOUNT_PAGES } from '../../routing/accountPages'
import { PATHS, type RouteName } from '../../routing/routes'
import { PageLink } from './PageLink'

function readRoutePath(routeName: RouteName): string | null {
  return routeName === 'notFound' ? null : PATHS[routeName]
}

export function AccountNavigation() {
  const currentPath = readRoutePath(useCurrentRoute())

  return (
    <nav className="account-nav" aria-label="Sua conta">
      {ACCOUNT_PAGES.map(({ label, path }) => (
        <PageLink key={path} path={path} current={path === currentPath}>
          {label}
        </PageLink>
      ))}
    </nav>
  )
}
