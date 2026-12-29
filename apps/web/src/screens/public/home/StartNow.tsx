import { PageLink } from '../../../components/layout/PageLink'
import { PATHS } from '../../../routing/routes'

export function StartNow() {
  return (
    <section className="home__section start-now">
      <h2>Comece pelo app que mais toma o seu tempo</h2>
      <PageLink path={PATHS.signUp} className="button">
        Criar conta
      </PageLink>
    </section>
  )
}
