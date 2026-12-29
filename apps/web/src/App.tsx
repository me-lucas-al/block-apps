import { Suspense } from 'react'
import type { PublicLinks } from './adapters/readPublicLinks'
import { LoadingNotice } from './components/layout/LoadingNotice'
import { SiteFooter } from './components/layout/SiteFooter'
import { SiteHeader } from './components/layout/SiteHeader'
import { useCurrentRoute } from './hooks/useCurrentRoute'
import { usePageChangeAnnouncement } from './hooks/usePageChangeAnnouncement'
import { isAccountRoute } from './routing/routes'
import { LazyAccountArea } from './screens/account/LazyAccountArea'
import { PublicPage } from './screens/public/PublicPage'

type AppProps = {
  readonly publicLinks: PublicLinks
}

export function App({ publicLinks }: AppProps) {
  const routeName = useCurrentRoute()
  const mainRef = usePageChangeAnnouncement(routeName)

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <SiteHeader showSignIn={!isAccountRoute(routeName)} />
      <main id="conteudo" ref={mainRef} tabIndex={-1}>
        {isAccountRoute(routeName) ? (
          <Suspense fallback={<LoadingNotice />}>
            <LazyAccountArea routeName={routeName} />
          </Suspense>
        ) : (
          <PublicPage routeName={routeName} publicLinks={publicLinks} />
        )}
      </main>
      <SiteFooter supportEmail={publicLinks.supportEmail} />
    </>
  )
}
