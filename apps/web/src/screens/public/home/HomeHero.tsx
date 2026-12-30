import { PageLink } from '../../../components/layout/PageLink'
import { PhonePreview } from '../../../components/phone/PhonePreview'
import { PATHS } from '../../../routing/routes'

export function HomeHero() {
  return (
    <section className="hero">
      <div className="hero__pitch">
        <h1>Seu celular, com hora para abrir.</h1>
        <p className="hero__lead">
          Escolha quais apps ficam bloqueados e quando cada um abre. O Block Apps bloqueia apps no Android
          e sites e buscas no navegador, pelas regras que você cria.
        </p>
        <PageLink path={PATHS.signUp} className="button hero__sign-up">
          Criar conta
        </PageLink>
        <p className="muted">Gratuito e sem anúncios.</p>
      </div>
      <PhonePreview />
    </section>
  )
}
