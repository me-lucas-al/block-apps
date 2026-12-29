import type { PublicLinks } from '../../adapters/readPublicLinks'
import type { PublicRouteName } from '../../routing/routes'
import { AccountDeletedPage } from './AccountDeletedPage'
import { AccountDeletionPage } from './AccountDeletionPage'
import { HomePage } from './HomePage'
import { NotFoundPage } from './NotFoundPage'
import { PrivacyPage } from './privacy/PrivacyPage'
import { TermsPage } from './TermsPage'

type PublicPageProps = {
  readonly routeName: PublicRouteName
  readonly publicLinks: PublicLinks
}

export function PublicPage({ routeName, publicLinks }: PublicPageProps) {
  switch (routeName) {
    case 'home':
      return <HomePage stores={publicLinks.stores} />
    case 'privacy':
      return <PrivacyPage supportEmail={publicLinks.supportEmail} />
    case 'terms':
      return <TermsPage supportEmail={publicLinks.supportEmail} />
    case 'accountDeletion':
      return <AccountDeletionPage supportEmail={publicLinks.supportEmail} />
    case 'accountDeleted':
      return <AccountDeletedPage />
    case 'notFound':
      return <NotFoundPage />
  }
}
