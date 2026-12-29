import type { StoreLink } from '../../adapters/readPublicLinks'
import { PageLink } from '../../components/layout/PageLink'
import { WeekSchedule } from '../../components/schedule/WeekSchedule'
import { PATHS } from '../../routing/routes'
import { BlockingTargets } from './BlockingTargets'
import { StoreLinks } from './StoreLinks'

type HomePageProps = {
  readonly stores: readonly StoreLink[]
}

export function HomePage({ stores }: HomePageProps) {
  return (
    <div className="home">
      <section className="hero">
        <div>
          <h1>
            Escolha as horas livres. <span>O resto da semana fica bloqueado.</span>
          </h1>
          <p className="lead">
            O Block Apps bloqueia aplicativos no Android e sites e buscas no navegador, pelas regras que
            você cria.
          </p>
          <PageLink path={PATHS.signUp} className="button">
            Criar conta
          </PageLink>
        </div>
        <WeekSchedule />
      </section>
      <StoreLinks stores={stores} />
      <BlockingTargets />
      <section className="home-section">
        <h2>Afrouxar uma regra leva tempo</h2>
        <p>
          Bloquear mais vale na hora. Remover uma regra ou liberar mais horários só vale depois de uma
          espera, de 24 horas por padrão. Se a vontade passar antes, é só cancelar o pedido.
        </p>
        <p>As regras ficam salvas no aparelho: sair da conta ou ficar sem internet não libera nada.</p>
      </section>
    </div>
  )
}
