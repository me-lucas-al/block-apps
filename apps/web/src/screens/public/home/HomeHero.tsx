import { PageLink } from '../../../components/layout/PageLink'
import { ExampleWeek } from '../../../components/schedule/ExampleWeek'
import { PATHS } from '../../../routing/routes'

export function HomeHero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <div className="hero__pitch">
          <h1>
            Escolha as horas livres. <span>O resto da semana fica bloqueado.</span>
          </h1>
          <p className="hero__lead">
            Para quem quer passar menos tempo no celular e se distrair menos no computador. O Block Apps
            bloqueia apps no Android e sites e buscas no navegador, pelas regras que você cria.
          </p>
          <PageLink path={PATHS.signUp} className="button">
            Criar conta
          </PageLink>
          <p className="muted">Gratuito e sem anúncios.</p>
        </div>
        <ExampleWeek />
      </div>
    </section>
  )
}
