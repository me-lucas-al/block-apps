import { PageLink } from '../../../components/layout/PageLink'
import { PATHS, type SignedInRouteName } from '../../../routing/routes'
import { ACCOUNT_NAVIGATION_LINKS } from './accountNavigationLinks'
import { NavigationIcon } from './NavigationIcon'

type AccountNavigationProps = {
  readonly currentRouteName: SignedInRouteName
}

export function AccountNavigation({ currentRouteName }: AccountNavigationProps) {
  return (
    <nav className="account-nav" aria-label="Sua conta">
      {ACCOUNT_NAVIGATION_LINKS.map(({ routeName, label }) => (
        <PageLink
          key={routeName}
          path={PATHS[routeName]}
          className="account-nav__link"
          currentPage={routeName === currentRouteName}
        >
          <NavigationIcon routeName={routeName} />
          {label}
        </PageLink>
      ))}
    </nav>
  )
}
